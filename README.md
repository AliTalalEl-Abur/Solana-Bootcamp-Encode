# SentinelCheck API

My application is SentinelCheck API, an instant security auditing microservice for developers and AI agents. It offers password strength analysis and detects exposed sensitive data (such as private keys or email addresses) within text snippets before they are published or saved to logs, charging $0.001 USDC per query.

API setup, wallets, and devnet payment records are in [sentinel-api/README.md](sentinel-api/README.md).

## Tokenomics & Mint Authority (Token-2022)

- **Token:** Sentinel Loyalty Points (SNTL) - Token-2022 con extensiones Metadata y NonTransferable. Mint: `FX5hHYj6qUuYn8fVLvCscP8dHxPsoqrAbscebxWBRvma`.
- **Mint Authority:** Mantenida en la wallet del servidor/administrador (Opción C) durante la fase de desarrollo en Devnet para recompensar el uso de la API. Antes de pasar a Mainnet, se transferirá a una cuenta multifirma (Multisig) o a una PDA del programa para garantizar que solo se emitan puntos mediante uso verificado. Wallet: `7FbAfGfEQrBpqiAXFyL4v6HBqRugcHqswxwhYrJGZdSj`.
