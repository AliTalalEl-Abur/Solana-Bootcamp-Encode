import * as anchor from "@anchor-lang/core";
import { Program } from "@anchor-lang/core";
import assert from "node:assert/strict";
import {
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
import { Credits } from "../target/types/credits";
import idl from "../target/idl/credits.json";

const USDC_MINT = new PublicKey("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU");
const ADMIN = new PublicKey("7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj");

describe("buy_credits", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = new Program(idl as Credits, provider) as Program<Credits>;
  const connection = provider.connection;
  const payer = (provider.wallet as anchor.Wallet).payer;

  const buyer = Keypair.generate();
  const stranger = Keypair.generate();

  let buyerUsdc: PublicKey;
  let treasuryUsdc: PublicKey;
  let fakeMint: PublicKey;
  let fakeBuyerToken: PublicKey;
  let fakeTreasury: PublicKey;
  let wrongTreasury: PublicKey;

  before(async () => {
    const fund = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: payer.publicKey,
        toPubkey: buyer.publicKey,
        lamports: 0.05 * LAMPORTS_PER_SOL,
      })
    );
    await provider.sendAndConfirm(fund);

    treasuryUsdc = (
      await getOrCreateAssociatedTokenAccount(connection, payer, USDC_MINT, ADMIN)
    ).address;
    buyerUsdc = (
      await getOrCreateAssociatedTokenAccount(connection, payer, USDC_MINT, buyer.publicKey)
    ).address;
    wrongTreasury = (
      await getOrCreateAssociatedTokenAccount(connection, payer, USDC_MINT, stranger.publicKey)
    ).address;

    fakeMint = await createMint(connection, payer, payer.publicKey, null, 6);
    fakeBuyerToken = (
      await getOrCreateAssociatedTokenAccount(connection, payer, fakeMint, buyer.publicKey)
    ).address;
    fakeTreasury = (
      await getOrCreateAssociatedTokenAccount(connection, payer, fakeMint, stranger.publicKey)
    ).address;
  });

  it("rejects a fake USDC mint", async () => {
    await expectFailure(
      buy(buyer, fakeMint, fakeBuyerToken, fakeTreasury, 1),
      /ConstraintAddress|usdc_mint/
    );
  });

  it("rejects a treasury that is not the admin wallet", async () => {
    await expectFailure(
      buy(buyer, USDC_MINT, buyerUsdc, wrongTreasury, 1),
      /ConstraintTokenOwner|treasury_usdc/
    );
  });

  it("rejects a buyer who cannot cover 0.01 USDC", async () => {
    await expectFailure(
      buy(buyer, USDC_MINT, buyerUsdc, treasuryUsdc, 1),
      /insufficient funds|custom program error: 0x1/i
    );
  });

  function buy(
    user: Keypair,
    mint: PublicKey,
    userToken: PublicKey,
    treasury: PublicKey,
    creditsToBuy: number
  ) {
    const [credits] = PublicKey.findProgramAddressSync(
      [Buffer.from("credits"), user.publicKey.toBuffer()],
      program.programId
    );

    return program.methods
      .buyCredits(new anchor.BN(creditsToBuy))
      .accounts({
        user: user.publicKey,
        usdcMint: mint,
        userUsdc: userToken,
        treasuryUsdc: treasury,
        credits,
        tokenProgram: TOKEN_PROGRAM_ID,
      })
      .signers([user])
      .rpc();
  }
});

async function expectFailure(pending: Promise<unknown>, pattern: RegExp) {
  try {
    await pending;
    assert.fail("transaction succeeded");
  } catch (error) {
    const text = errorText(error);
    assert.match(text, pattern, text);
  }
}

function errorText(error: unknown): string {
  const err = error as { message?: string; logs?: string[] };
  return [err?.message, err?.logs?.join("\n"), String(error)].filter(Boolean).join("\n");
}
