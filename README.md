# CryptoPortfolio CLI

Beautiful terminal-based cryptocurrency portfolio tracker with real-time prices and P/L tracking.

## Features

- **Live Prices** — Real-time from CoinGecko (no API key needed)
- **Multi-Wallet** — Track holdings across any coin
- **P/L Tracking** — Average cost basis + profit/loss calculation
- **Top Coins** — Market overview with top 20 by market cap
- **Colorful UI** — ANSI colors, sparklines, formatted tables

## Install

```bash
git clone https://github.com/dewayuna/crypto-portfolio-cli.git
cd crypto-portfolio-cli
npm install
npm link
```

## Usage

```bash
# Add holdings
crypto-portfolio add bitcoin 0.5 --cost 42000
crypto-portfolio add ethereum 10 --cost 2800
crypto-portfolio add solana 100 --cost 95

# Show portfolio with live prices
crypto-portfolio show

# Sort by 24h change
crypto-portfolio show --sort change

# Check single price
crypto-portfolio price bitcoin

# Top 20 coins by market cap
crypto-portfolio top

# List holdings
crypto-portfolio list

# Remove a coin
crypto-portfolio remove solana

# Clear everything
crypto-portfolio clear
```

## Example Output

```
  ╔══════════════════════════════════════════════════════════╗
  ║           CRYPTO PORTFOLIO TRACKER                      ║
  ╚══════════════════════════════════════════════════════════╝

  ┌──────────┬──────────────┬──────────────┬──────────────────┬────────────┬──────────────────┐
  │ COIN     │ AMOUNT       │ PRICE        │ VALUE            │ 24H        │ P/L              │
  ├──────────┼──────────────┼──────────────┼──────────────────┼────────────┼──────────────────┤
  │ BTC      │ 0.5          │ $67,432.00   │ $33,716.00       │ +2.34%     │ +$12,716.00      │
  │ ETH      │ 10           │ $3,521.00    │ $35,210.00       │ -1.20%     │ +$7,210.00       │
  │ SOL      │ 100          │ $178.50      │ $17,850.00       │ +5.67%     │ +$8,350.00       │
  └──────────┴──────────────┴──────────────┴──────────────────┴────────────┴──────────────────┘

  Total Value:  $86,776.00
  Total Cost:   $61,100.00
  Total P/L:    +$25,676.00 (42.02%)
```

## Tech Stack

- Node.js (ES Modules)
- Commander.js — CLI framework
- Chalk — Terminal colors
- cli-table3 — Beautiful tables
- CoinGecko API — Free crypto data

## License

MIT
