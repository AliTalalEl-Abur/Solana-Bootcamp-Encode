import dotenv from "dotenv";
import bs58 from "bs58";
import { createKeyPairSignerFromBytes } from "@solana/kit";
import { wrapFetchWithPayment, x402Client } from "@x402/fetch";
import { ExactSvmScheme } from "@x402/svm/exact/client";

dotenv.config();

async function main() {
  const DEVNET = "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1";
  const signer = await createKeyPairSignerFromBytes(
    bs58.decode(process.env.BUYER_PRIVATE_KEY!)
  );

  // Configure the x402 client with the Solana scheme
  const client = new x402Client().register(DEVNET, new ExactSvmScheme(signer));
  const payFetch = wrapFetchWithPayment(fetch, client);

  console.log("Calling the API and paying automatically...");
  const res = await payFetch("http://localhost:4021/audit?text=SuperClave2026!");

  const data = await res.json();
  console.log("Response received:", data);
  console.log("Payment header:", res.headers.get("x-payment-response"));
}

main().catch(console.error);
