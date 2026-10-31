# Bubble World Order System

Monorepo for the customer ordering app, admin console, and backend API.

## 1.0

Chinese notes for this release: `1.0更新说明.txt`.

The customer app is a static site. Orders, points, coupons, complaints, and reviews stay in the browser. Open the admin console from the same address as the customer pages to see those records. The customer menu is stored in the frontend, and checkout does not call the Spring API. Interface copy is Simplified Chinese, with an English switch. The bottom navigation is Home, Cart, and Profile. Prices use `$`, and tax is 5%.

### Home

- Posters advance every 5 seconds.
- The first poster offers 50 points for signing up, plus a $5 birthday coupon and $5 off for every 100 points. Tapping it opens registration for a nickname and phone number. Email is optional. The 50 points are poster copy. The balance comes from placed orders.
- The second poster is the seasonal special, showing Bloody Shrek and Ghost in the House, and opens the seasonal drinks.

### Ordering

- Guests can browse drinks, food, and desserts. Adding an item opens a cart panel that closes after 15 seconds.
- Food can be dine-in or takeout at the same price. Drinks do not have this choice. Dine-in and takeout stay on separate cart lines.
- When a combo is set to “other drink” and the guest adds that drink, a 15-second notice says $3 has been deducted. The discount is applied in the cart and at checkout. The stored food price stays unchanged. One other-drink combo matches one drink.

### Cart and checkout

- Checkout asks for a table number. The table number records the seat.
- Payment methods are cash (pay at the counter) and credit / debit card.
- Checkout can apply points or one coupon. The two coupons cannot be used together.
- The bill shows the item total, coupon, points deduction, 5% tax, tip, and points earned after the coupon and points deduction.
- Tip choices are Custom, 12%, 15%, and 18%. Tips are calculated on the pre-tax amount. Each percentage shows its dollar amount. A custom amount shows its percentage of the pre-tax total.
- Every 100 points deducts $5. Points earned are the rounded amount after discounts and before tax.
- Each order gets a 6-character order ID. The success page and order history show it. Lookup uses this order ID. The table number records the seat.

### Coupons and points

- Birthday coupon: $5 off, valid for 30 days.
- Spend coupon: $2 off $15, valid for 14 days.
- The profile shows the use-by date. A coupon within 7 days is marked as expiring soon. Used or expired coupons cannot be selected.
- Points come from placed orders. A new order adds points earned and subtracts points redeemed on that order. An older order uses the rounded order total.

### Remember this order

- The cart can save the latest order for guests who order the same dishes again. A × beside the button dismisses the prompt.
- After saving, a smaller “Order saved” notice stays for 15 seconds. It can add those dishes to the cart, and it also has a ×.
- Dismissing a prompt hides that same order. Saving a different order shows the prompt again.

### Profile

- Shows points, the loyalty card, coupons, the email toggle, and order history.
- Guests can sign out or delete the account. Deleting clears the cart, orders, table number, point source, coupons, email preference, and the saved order.
- Complaints and reviews already sent stay available to management after the account is deleted.

### Reviews and complaints

- After checkout, the guest can review or file a complaint. Both are also available on the profile page.
- A review scores each ordered dish, then adds an overall score, a service score, and a comment.
- Complaints are sent to the admin console. Management can record the action taken and mark the complaint handled.

### Admin

- Complaints: read each complaint and save the action taken.
- Reviews: see each dish rating, the overall rating, the service rating, and the comment.
- Orders: look up dishes and the total by order ID. A table number does not find an order.

## Structure

```
OrderSystem/
├── frontend/     # Customer ordering UI (static, GitHub Pages ready)
├── admin/        # Management console UI (static)
└── backend/      # Spring Boot API + database
```

| Folder | Role | Run locally | Deploy |
|--------|------|-------------|--------|
| `frontend/` | Customer menu & cart | Open `frontend/html/index.html` or Live Server | GitHub Pages |
| `admin/` | Menu / order management | Open `admin/index.html` | GitHub Pages (or separate path) |
| `backend/` | REST API | `cd backend && mvn spring-boot:run` | Railway / Render / VPS |

## Frontend

Entry page: `frontend/html/index.html`

Relative paths between `html/`, `js/`, `css/`, and `resources/` are unchanged from the old layout.

## Admin

Entry page: `admin/index.html`

1.0 can review complaints, read reviews, and look up an order by its order ID. Those screens read the customer site's browser storage, so open admin from the same origin as the customer pages. Menu editing is still a placeholder for `/api/items`.

## Backend

- Stack: Java 17 + Spring Boot 3
- Health check: `GET http://localhost:8080/api/health`
- Local DB: H2 file under `backend/data/`
- First launch seeds 2 sample menu items (classic combo + Oreo drink)

```bash
cd backend
mvn spring-boot:run
```

### Menu API (`/api/items`)

| Method | Path | Who | Purpose |
|--------|------|-----|---------|
| GET | `/api/items` | Customer / Admin | List items (`?category=FOOD\|DRINK&subcategory=...&availableOnly=true`) |
| GET | `/api/items/{id}` | Customer / Admin | Item detail |
| POST | `/api/items` | Admin | Create item |
| PUT | `/api/items/{id}` | Admin | Update item |
| DELETE | `/api/items/{id}` | Admin | Delete item |

Create/update body example:

```json
{
  "nameZh": "经典套餐",
  "nameEn": "Classic Combo",
  "descriptionZh": "营养均衡套餐",
  "descriptionEn": "Balanced combo",
  "price": 12.99,
  "imageUrl": "/resources/ItemImages/Foods/default.png",
  "category": "FOOD",
  "subcategory": "main-course",
  "ingredients": ["chicken", "vegetables", "rice"],
  "available": true
}
```

### Order API (`/api/orders`)

| Method | Path | Who | Purpose |
|--------|------|-----|---------|
| POST | `/api/orders` | Customer | Submit cart as order |
| GET | `/api/orders` | Admin | List orders (`?status=PENDING`) |
| GET | `/api/orders/{id}` | Both | Order detail |
| PATCH | `/api/orders/{id}/status` | Admin | Update status |

Create order body example:

```json
{
  "note": "少辣",
  "language": "zh",
  "lines": [
    { "menuItemId": 1, "quantity": 2, "options": "spicy=mild;size=large" },
    { "menuItemId": 2, "quantity": 1, "options": "ice=halfIce;sugar=lessSugar" }
  ]
}
```

Order statuses: `PENDING` → `PREPARING` → `READY` → `COMPLETED` (or `CANCELLED`).

Quick try with curl:

```bash
curl http://localhost:8080/api/items
curl -X POST http://localhost:8080/api/orders -H "Content-Type: application/json" -d "{\"language\":\"zh\",\"lines\":[{\"menuItemId\":1,\"quantity\":1}]}"
curl -X PATCH http://localhost:8080/api/orders/1/status -H "Content-Type: application/json" -d "{\"status\":\"PREPARING\"}"
```

## GitHub Pages note

GitHub Pages can host `frontend/` and `admin/` as static sites. The API must be hosted separately; point frontends at that API base URL (CORS is already prepared for local and `*.github.io`).
