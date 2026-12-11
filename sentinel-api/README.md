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
- **Buyer balance:** 1 SOL on devnet (airdrop for network fees)
- **Buyer test USDC:** 19.999 USDC left after the $0.001 audit payment
- **Seller test USDC:** 0.001 USDC received
- **Audit payment:** https://explorer.solana.com/tx/fyyKrauGbiVbdfSbnWuEL62hJ9Topk7whEnWViXw4n52xMETNp6FSwnqS2mHbGteXagoTC2GXkrXf15RZyvWPvV?cluster=devnet
- **Devnet USDC mint:** `4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU`
- **USDC transfer:** https://explorer.solana.com/tx/53aJe8fMQAooy8A4JsSDaVki6XCjngtaG6Dj9G8bgtYNgjRE8By4jw4nFdsUiKwebWY7D2Et9fx7iXufX3kiCsL3?cluster=devnet
