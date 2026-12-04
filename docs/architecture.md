# Architecture

> Round 1 contains design only. Implementation starts in the Aethermind build phase (from 11 December, 12:00 PM).

## Components

| Component | Role | Planned technology |
| --- | --- | --- |
| Messenger connector | Receives customer messages through Meta webhooks and sends replies through the Send API | Meta Messenger Platform |
| Backend API | Webhook endpoint, business logic, tool calls | FastAPI (Python) |
| Order extractor | Turns Banglish chat into structured order fields with a confidence score | Qwen2.5 0.5B-1.5B + LoRA, served on a CPU (GGUF) |
| Risk model | Scores COD refusal risk 0-100 and returns the top reasons | Gradient-boosted classifier (scikit-learn) |
| Reply model | Writes short replies in Banglish using tool calls (stock lookup, price lookup, order status) | Free-tier LLM API |
| Database | Sellers, products, orders, payments, returns | PostgreSQL (Neon) |
| Dashboard | Order cards, risk, payments, returns, insights | Next.js on Vercel |
| Seller alerts | New order and risk alerts | Telegram Bot API |
| Courier | Booking and tracking | Pathao Courier sandbox API |

## Message flow

1. A customer sends a message to the seller's Facebook Page.
2. Meta sends a webhook event to `POST /webhook/messenger` on the FastAPI backend.
3. The backend loads the conversation and runs the **order extractor**.
   - If a required field is missing or confidence is below the threshold, the reply model asks a clarifying question.
4. When the order card is complete, the **risk model** scores it.
5. The order is saved in PostgreSQL and the seller gets a Telegram alert.
6. Depending on the risk level, the assistant sends a confirmation message or an advance-payment request.
7. The seller taps **Confirm** on the dashboard; the backend books the courier and replies to the customer.

## Connecting a seller's Facebook Page

1. ChatCart is registered as a Meta app with the Messenger product enabled.
2. The seller logs in with Facebook from the dashboard, picks their Page and grants the messaging permissions. ChatCart stores a Page access token (encrypted); it never sees the seller's password.
3. ChatCart subscribes the Page to the app's webhooks (messages, postbacks, message echoes).
4. Replies are sent through the Send API as the Page.

Constraints we design around:

- **24-hour window:** a Page can reply freely within 24 hours of the customer's last message, so confirmation and advance requests are sent inside that window.
- **Seller takes over:** message echoes tell us when the seller replied manually; the assistant pauses that conversation.
- **Development vs live:** in development mode only people with a role on the app can chat with it, which is enough for the demo with a test Page. Live use with real customers needs Meta App Review and Business Verification, planned after the pilot.

## Guardrails

- Prices, stock and delivery charges are read from the database through tool calls; the language model never invents them.
- Nothing ships without the seller's confirmation.
- Low-confidence extractions trigger a question to the customer instead of a guess.
- Risk reasons are shown in Bangla; the seller can override any decision.
- Phone numbers used for risk history are stored hashed; customer data is never sold or shared.

## Evaluation plan

| What | Metric | Target |
| --- | --- | --- |
| Order extraction | Field-level accuracy on a held-out set of Banglish order chats | 90%+ |
| Clarifying questions | Share of incomplete orders where the assistant asked instead of guessing | 100% |
| Risk model | Precision on the high-risk band, against pilot sellers' refusal history | Measured in pilot |
| Pilot (5 sellers, 4 weeks) | Refusal rate, minutes per order, return rate, before vs after | Report on Demo Day |

## Data

- Training chats: anonymised order conversations from pilot sellers (with consent) plus synthetic Banglish variations.
- No customer data is used for training without the seller's consent.
