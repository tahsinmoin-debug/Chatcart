# ChatCart

**An AI assistant for a Facebook Page inbox, with a seller dashboard.**
Built for small Bangladeshi online sellers who take orders in Messenger and ship cash on delivery (COD).

Team Asterisk, BRAC University · Aethermind 2026 · Category: Daily Goods (FMCG) and Retail · SDG 8.3, 5.b

**Live mockup:** https://tahsinmoin-debug.github.io/Chatcart/ (landing page, customer chat demo and seller dashboard, sample data)

> **Round 1 status:** this repository contains documentation and a static UI mockup only.
> Following the Aethermind rules, no backend, AI or database code is written before the build phase opens (11 December, 12:00 PM).

---

## The problem

- Bangladesh has about **2-2.5 lakh F-commerce entrepreneurs**, about **60,000** of them with regular sales (e-CAB estimate).
- Orders arrive as free-form Banglish chat and are copied by hand: Messenger → notebook or Excel → courier panel → bKash SMS check.
- **60%+ of online orders are cash on delivery**, and an estimated **20-30% of unverified COD orders are refused** at the door.
- One refused 500 g parcel outside Dhaka costs the seller about **Tk 165** (Tk 110 delivery + Tk 55 return, Pathao rates).
- Example: 100 COD orders a month with 20% refused = **Tk 3,300 lost every month**, plus hours of copy-paste.

Full figures and sources: [docs/research.md](docs/research.md)

## What ChatCart does

ChatCart has two parts:

1. **ChatCart Assistant**: connects to the seller's Facebook Page and replies to customers in Messenger.
2. **ChatCart Dashboard**: a web app (works on a phone) where the seller sees and confirms every order.

| Seller pain | What ChatCart does |
| --- | --- |
| Typing every order by hand | Reads Banglish chat ("M size ta Mirpur e pathan"), fills in the order card, and asks the customer when something is missing or unclear |
| COD refusals | Scores each order's refusal risk from chat signals and courier history; risky orders get an auto confirmation message or a small bKash advance request for the delivery charge |
| Checking payments | Matches the customer's bKash/Nagad TrxID and amount against the seller's payment records |
| Booking couriers | Prepares the courier booking; the seller confirms with one tap |
| Returns | Size help before ordering, a return desk that logs every reason, and monthly Bangla tips such as "Size M e return beshi, size chart din" |

**The seller stays in control.** The AI suggests; nothing ships until the seller taps confirm.

More detail: [docs/product.md](docs/product.md)

## How it works

```
Customer message in Messenger
        │  (Meta webhook)
        ▼
FastAPI backend ──► Banglish order model (fills the order, asks when unsure)
        │        └► Risk model (0-100 score + reasons in Bangla)
        ▼
PostgreSQL ──► Next.js dashboard + Telegram alert to the seller
        │
        ▼
Seller taps confirm ──► courier booking (Pathao sandbox) + reply to the customer
```

Architecture, Messenger integration and guardrails: [docs/architecture.md](docs/architecture.md)

## Planned tech stack

| Layer | Choice |
| --- | --- |
| Dashboard | Next.js on Vercel |
| Backend | FastAPI (Python) |
| Database | PostgreSQL (Neon) |
| Order extraction | Qwen2.5 (0.5B-1.5B) fine-tuned with LoRA on Banglish order chats |
| Risk model | Gradient-boosted classifier (scikit-learn) |
| Replies | Free-tier LLM API with tool calls; prices and stock always read from the database |
| Channels | Facebook Messenger Platform, Telegram Bot API for seller alerts |
| Courier | Pathao Courier sandbox API |

## Business model

Freemium: **Free** up to 100 orders a month, **Pro Tk 699 a month** for unlimited orders, payment matching, courier booking and return insights. Details: [docs/business.md](docs/business.md)

## Repository layout

```
chatcart/
├── README.md
├── LICENSE              MIT
├── docs/
│   ├── research.md      market data and sources
│   ├── product.md       features and user flows
│   ├── architecture.md  system design, Messenger integration, guardrails
│   └── business.md      pricing, Year 1 plan, pilot plan
├── mockup/              static UI mockup (Round 1): landing page, chat demo, dashboard
└── .github/workflows/   GitHub Pages deployment of the mockup
```

## SDG alignment

- **SDG 8.3**: supports micro and small enterprises to grow and formalise their operations.
- **SDG 5.b**: puts useful technology in the hands of women entrepreneurs, who run most new Facebook businesses in Bangladesh.

## AI tools used

As required by the Aethermind rules, we list the AI tools used in this project:

- **Claude (Anthropic)**: market research, drafting the pitch deck text, the video script, these docs, and building the static mockup (HTML/CSS/JS).
- **AI image generation**: the photos of people in the pitch deck are AI-generated illustrations and are labelled as such in the deck.

*(Team: add any other AI tool you use, e.g. coding assistants, before each submission.)*

## Team Asterisk

BRAC University, Department of Computer Science and Engineering.

## License

[MIT](LICENSE)
