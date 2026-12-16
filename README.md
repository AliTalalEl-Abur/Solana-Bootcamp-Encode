# SentinelCheck API

My application is SentinelCheck API, an instant security auditing microservice for developers and AI agents. It offers password strength analysis and detects exposed sensitive data (such as private keys or email addresses) within text snippets before they are published or saved to logs, charging $0.001 USDC per query.

Wallets, the local server, and the first devnet USDC payment are recorded in [sentinel-api/README.md](sentinel-api/README.md). Private keys stay in `sentinel-api/.env` and are not committed.

## Week 1 — x402 paywall

- **Server:** `sentinel-api/server.ts` on http://localhost:4021
- **Client:** `sentinel-api/client.ts`
- **Price:** $0.001 USDC on Solana devnet
- **Audit payment:** https://explorer.solana.com/tx/fyyKrauGbiVbdfSbnWuEL62hJ9Topk7whEnWViXw4n52xMETNp6FSwnqS2mHbGteXagoTC2GXkrXf15RZyvWPvV?cluster=devnet

## Week 2 and 3 — prepaid credits

The Anchor program `credits` sells credits on devnet. `buy_credits` charges USDC with a Token program CPI and adds the credits in the same transaction. `top_up` and `spend` are still in the program.

- **Program:** `4kzaEjWqpKj5veiSY7weiMLSM4uzCCtnQzxfMvmyjeTj`
- **Explorer:** https://explorer.solana.com/address/4kzaEjWqpKj5veiSY7weiMLSM4uzCCtnQzxfMvmyjeTj?cluster=devnet
- **Upgrade authority:** `7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj`
- **Upgrade with `buy_credits`:** https://explorer.solana.com/tx/3YZHLrWQquuv4a4HP24USdyu1DEnMifpQZfU9Eu33cRSYeoK56qeFUZeUZqwKhVigw8w9expRQBd6EAqLmV8tT9e?cluster=devnet
- **IDL account:** `DyZrWT6J8DDPGkCG9tGy98QskSnamTw8NmnnVYFxvYJB`
- **USDC mint:** `4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU`
- **Price:** 0.01 USDC per credit (10,000 base units)
- **Payment check:** `sentinel-api/verify.ts` accepts a transaction only when it succeeded, the mint is official devnet USDC, the recipient is the seller, the amount covers the expected base units, and the signature was not used before.
- **Rejection tests:** `credits/tests/credits.ts` (fake USDC, wrong treasury, insufficient USDC). Last run on devnet: 3 passing.

## Tokenomics & Mint Authority (Token-2022)

- **Token:** Sentinel Loyalty Points (SNTL) - Token-2022 con extensiones Metadata y NonTransferable. Mint: `FX5hHYj6qUuYn8fVLvCscP8dHxPsoqrAbscebxWBRvma`.
- **Mint Authority:** Mantenida en la wallet del servidor/administrador (Opción C) durante la fase de desarrollo en Devnet para recompensar el uso de la API. Antes de pasar a Mainnet, se transferirá a una cuenta multifirma (Multisig) o a una PDA del programa para garantizar que solo se emitan puntos mediante uso verificado. Wallet: `7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj`.
- **Explorer:** https://explorer.solana.com/address/FX5hHYj6qUuYn8fVLvCscP8dHxPsoqrAbscebxWBRvma?cluster=devnet
- **Seller token account:** `9M1C7JxiWK7C7iWujW6UsqrJzJkVezCwGDs1sp481qTP` (100 SNTL)
- **Decimals:** 0
- **Extensions:** Non-transferable, Metadata Pointer, Metadata
- **Name / symbol / URI:** Sentinel Loyalty Points / SNTL / https://sentinelcheck.api
