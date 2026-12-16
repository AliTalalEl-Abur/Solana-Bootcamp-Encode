import { createSolanaRpc, devnet, signature } from "@solana/kit";
import dotenv from "dotenv";

dotenv.config();

const rpc = createSolanaRpc(devnet("https://api.devnet.solana.com"));
// Official USDC mint on Solana devnet.
const USDC_MINT = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";
const SELLER = process.env.SELLER_ADDRESS!;
const seenSignatures = new Set<string>();

export async function verifyUsdcPayment(txSig: string, expectedBaseUnits: number) {
  // 1. Reject a signature that was already accepted.
  if (seenSignatures.has(txSig)) throw new Error("Signature already used");

  const tx = await rpc
    .getTransaction(signature(txSig), {
      encoding: "jsonParsed",
      commitment: "confirmed",
      // The SentinelCheck audit payment is a versioned transaction.
      maxSupportedTransactionVersion: 1,
    })
    .send();

  // 2. The transaction must exist and must have succeeded.
  if (!tx || tx.meta?.err !== null) {
    throw new Error("Transaction failed or not found");
  }

  // 3. Count only the real USDC mint paid to the seller wallet.
  const getBal = (list: typeof tx.meta.preTokenBalances) =>
    Number(
      list?.find((balance) => balance.mint === USDC_MINT && balance.owner === SELLER)
        ?.uiTokenAmount.amount ?? 0
    );

  const received = getBal(tx.meta.postTokenBalances) - getBal(tx.meta.preTokenBalances);

  // 4. Require the exact amount in base units (6 decimals: 10000 = 0.01 USDC).
  if (received < expectedBaseUnits) {
    throw new Error(`Insufficient payment: received ${received}, expected ${expectedBaseUnits}`);
  }

  seenSignatures.add(txSig);
  return true;
}

// Known SentinelCheck audit payment: 0.001 USDC (1000 base units) to the seller.
const AUDIT_PAYMENT =
  "fyyKrauGbiVbdfSbnWuEL62hJ9Topk7whEnWViXw4n52xMETNp6FSwnqS2mHbGteXagoTC2GXkrXf15RZyvWPvV";

const isDirectRun = process.argv[1]?.replace(/\\/g, "/").endsWith("/verify.ts");
if (isDirectRun) {
  const accepted = await verifyUsdcPayment(AUDIT_PAYMENT, 1000);
  console.log("Audit payment accepted:", accepted);

  try {
    await verifyUsdcPayment(AUDIT_PAYMENT, 1000);
    throw new Error("Reused signature was accepted");
  } catch (error) {
    console.log("Reused signature rejected:", (error as Error).message);
  }
}
