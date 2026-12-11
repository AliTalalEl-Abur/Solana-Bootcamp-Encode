import express from "express";
import dotenv from "dotenv";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactSvmScheme } from "@x402/svm/exact/server";
import { createPaywall, svmPaywall } from "@x402/paywall";

dotenv.config();

const app = express();
const DEVNET = "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1";
const SELLER_ADDRESS = process.env.SELLER_ADDRESS!;

const facilitator = new HTTPFacilitatorClient({
  url: "https://x402.org/facilitator",
});

const paywall = createPaywall()
  .withNetwork(svmPaywall)
  .withConfig({
    appName: "SentinelCheck API",
    testnet: true,
  })
  .build();

// Protect the route with the x402 paywall at $0.001 USDC
app.use(
  paymentMiddleware(
    {
      "GET /audit": {
        accepts: [
          {
            scheme: "exact",
            price: "$0.001",
            network: DEVNET,
            payTo: SELLER_ADDRESS,
          },
        ],
        description: "Password security audit",
      },
    },
    new x402ResourceServer(facilitator).register(DEVNET, new ExactSvmScheme()),
    {
      appName: "SentinelCheck API",
      testnet: true,
    },
    paywall
  )
);

app.get("/", (_req, res) => {
  res.json({
    service: "SentinelCheck API",
    audit: "GET /audit?text=your-password",
  });
});

// Service logic (runs only if the user has paid)
app.get("/audit", (req, res) => {
  const password = (req.query.text as string) || "";
  const score = Math.min(100, password.length * 10 + (/[A-Z]/.test(password) ? 20 : 0) + (/[0-9]/.test(password) ? 20 : 0));

  res.json({
    service: "SentinelCheck API",
    analyzedLength: password.length,
    securityScore: `${score}/100`,
    status: score >= 70 ? "SECURE" : "WEAK",
    timestamp: new Date().toISOString(),
  });
});

app.listen(4021, () => {
  console.log("SentinelCheck server running at http://localhost:4021");
});
