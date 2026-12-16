# SentinelCheck API

My application is SentinelCheck API, an instant security auditing microservice for developers and AI agents. It offers password strength analysis and detects exposed sensitive data (such as private keys or email addresses) within text snippets before they are published or saved to logs, charging $0.001 USDC per query.

## Solana CLI

- **Version:** solana-cli 4.4.2 (Agave)
- **RPC:** https://api.devnet.solana.com
- **WebSocket:** wss://api.devnet.solana.com/
- **Config:** /home/ali/.config/solana/cli/config.yml

## Server

- **App:** http://localhost:4021
- **Audit:** http://localhost:4021/audit?text=miclave123

## Wallets

- **Seller address:** `7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj`
- **Buyer address:** `5TivcTeoKGQwyty72hUBAs7GcVUrndvKoDtJ9wy2hfte`
- **Seller balance:** 0.434724869 SOL on devnet, after the credits upgrade and the Week 3 tests
- **Buyer balance:** 0.049230525 SOL on devnet, after funding the seller deploy
- **Buyer test USDC:** 19.999 USDC left after the $0.001 audit payment
- **Seller test USDC:** 0.001 USDC received
- **Audit payment:** https://explorer.solana.com/tx/fyyKrauGbiVbdfSbnWuEL62hJ9Topk7whEnWViXw4n52xMETNp6FSwnqS2mHbGteXagoTC2GXkrXf15RZyvWPvV?cluster=devnet
- **Devnet USDC mint:** `4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU`
- **USDC transfer:** https://explorer.solana.com/tx/53aJe8fMQAooy8A4JsSDaVki6XCjngtaG6Dj9G8bgtYNgjRE8By4jw4nFdsUiKwebWY7D2Et9fx7iXufX3kiCsL3?cluster=devnet

## Tokenomics & Mint Authority (Token-2022)

- **Token:** Sentinel Loyalty Points (SNTL) - Token-2022 con extensiones Metadata y NonTransferable. Mint: `FX5hHYj6qUuYn8fVLvCscP8dHxPsoqrAbscebxWBRvma`.
- **Mint Authority:** Mantenida en la wallet del servidor/administrador (Opción C) durante la fase de desarrollo en Devnet para recompensar el uso de la API. Antes de pasar a Mainnet, se transferirá a una cuenta multifirma (Multisig) o a una PDA del programa para garantizar que solo se emitan puntos mediante uso verificado. Wallet: `7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj`.
- **Explorer:** https://explorer.solana.com/address/FX5hHYj6qUuYn8fVLvCscP8dHxPsoqrAbscebxWBRvma?cluster=devnet
- **Seller token account:** `9M1C7JxiWK7C7iWujW6UsqrJzJkVezCwGDs1sp481qTP` (100 SNTL, non-transferable)

## Credits program

- **Program:** `4kzaEjWqpKj5veiSY7weiMLSM4uzCCtnQzxfMvmyjeTj`
- **Explorer:** https://explorer.solana.com/address/4kzaEjWqpKj5veiSY7weiMLSM4uzCCtnQzxfMvmyjeTj?cluster=devnet
- **Upgrade with `buy_credits`:** https://explorer.solana.com/tx/3YZHLrWQquuv4a4HP24USdyu1DEnMifpQZfU9Eu33cRSYeoK56qeFUZeUZqwKhVigw8w9expRQBd6EAqLmV8tT9e?cluster=devnet
- **Price:** 0.01 USDC per credit, paid to the seller by CPI in the same transaction that mints the credits
- **On-chain payment check:** `verify.ts`
