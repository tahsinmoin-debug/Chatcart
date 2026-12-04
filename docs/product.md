# Product

ChatCart is an AI assistant that sits in a seller's Facebook Page inbox, plus a web dashboard where the seller confirms every order. Customers keep chatting in Messenger as they do today; they never install anything.

## Who it is for

A small Facebook seller (clothing, cosmetics, home goods) taking 30-300 orders a month, mostly cash on delivery, often running the business alone or with one helper. Many are women working from home.

## Core features

### 1. Banglish order capture
- Reads messages such as "apu M size ta Mirpur e pathan, bikash e dibo".
- Fills an order card: product, size, colour, quantity, name, phone, address, area, payment method.
- If a field is missing or the model is not confident, it asks the customer a short question instead of guessing.

### 2. COD refusal prevention
- Every order gets a risk score from 0 to 100.
- Signals: new or repeat number, courier delivery history for that number, district, order value, time of order, chat signals (vague address, no reply to questions).
- **Low risk:** the order goes through normally.
- **Medium risk:** the customer gets an automatic confirmation message; the parcel waits until they reply.
- **High risk:** the customer is asked to pay only the delivery charge in advance by bKash. The seller sets the thresholds.
- The top reasons are shown to the seller in Bangla, so the score is never a black box.

### 3. Payment matching
- When a customer sends a bKash/Nagad TrxID, ChatCart matches the ID and amount against the seller's payment records and marks the order "Paid".

### 4. One-tap courier booking
- The courier booking (Pathao sandbox in the MVP) is prepared from the order card; the seller confirms it with one tap.

### 5. Returns
- **Size help:** suggests a size from the customer's height and weight before they order.
- **Return desk:** customers request a return in chat; ChatCart tags the reason (size, colour, damage, changed mind) and the seller approves.
- **Monthly insights in Bangla:** for example, "Maroon kurti, Size M: 6 returns this month. Add a size chart."

## Seller flow

1. The seller signs up and connects their Facebook Page (Facebook Login, picks the Page).
2. They add products, prices and stock, or import them from a sheet.
3. A customer messages the Page; ChatCart replies and builds the order.
4. The seller gets a Telegram alert and sees the order card, risk score and payment status on the dashboard.
5. The seller taps **Confirm**; the courier is booked and the customer gets a confirmation.

## Human in the loop

- The AI never ships an order on its own: the seller confirms every order.
- If the seller replies to a chat manually, the assistant pauses for that conversation.
- Prices and stock always come from the database, never from the language model.
