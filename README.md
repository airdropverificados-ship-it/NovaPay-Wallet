# NovaPay Wallet — Telegram Bot (early prototype)

Early prototype (July 2026) of the **NovaPay** Telegram wallet bot: a
multi-chain self-custody wallet with a B2B API. This repository holds the
first minimal version; the current NovaPay codebase lives in
[novapay-backend](https://github.com/airdropverificados-ship-it/novapay-backend).

## What it does

- `/start` — welcomes the user and shows a demo B2B API key.
- `/wallet` — shows demo balances (USDT, $NVT airdrop) and the connected
  GetBlock nodes (LTC, SOL, TON, TRX, BSC).

## Stack

Node.js + [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api)
(long polling).

## Run it

```bash
npm install
node index.js
```

## ⚠️ Security note

This is an early prototype and it hardcodes credentials in `index.js`. Do not
reuse the token or API keys from this code — revoke them (via @BotFather and
the GetBlock dashboard) and move secrets to environment variables before any
real use.

## Status

Prototype — superseded by
[novapay-backend](https://github.com/airdropverificados-ship-it/novapay-backend).
