# VeloraMart — E-Commerce Testing Storefront for Dark Pattern Detection

A realistic, frontend-only e-commerce testing website built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, and Lucide React**. Designed specifically to test DOM inspection, classification, price-journey tracking, and false-positive handling in a **Dark Pattern Detector Chrome Extension**.

> **Disclaimer:** This is a simulated frontend-only testing environment. No backend, database, real payment gateway, or built-in dark pattern detection engine is included.

---

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (with Light & Dark themes)
- **Animations:** Framer Motion
- **Routing:** React Router v7
- **Icons:** Lucide React
- **Persistence:** Browser `LocalStorage` (cart, wishlist, saved items, price snapshot, theme)

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Pages & Routes

| Page | Route | Purpose |
|---|---|---|
| `index.html` | `/` | Realistic e-commerce homepage with hero, categories, and featured products |
| `store-demo.html` | `/store-demo.html` | Flash deals with False Urgency, 10:00 non-persistent timer, Confirmshaming popup, Hidden Subscription, Preselected Add-ons, and Social Proof |
| `product-demo.html` | `/product-demo.html` | Product detail view & 13-product filterable catalog across 6 categories |
| `cart-demo.html` | `/cart-demo.html` | Shopping cart with LocalStorage persistence and **₹1,199** baseline Price Journey snapshot |
| `checkout-demo.html` | `/checkout-demo.html` | Checkout simulation adding **₹74** in drip fees (`₹1,199 → ₹1,273`) and preselected optional add-ons |
| `offers-demo.html` | `/offers-demo.html` | Promotional offers & filterable **30 Dark Pattern Test Scenarios** QA manifest |
| `about-demo.html` | `/about-demo.html` | Testing environment guide, Price Journey & Timer Reset instructions, and Reset Demo control |

---

## Key QA Scenarios

1. **Price Journey (`₹1,199 → ₹1,273`)**
   - Default cart subtotal in `cart-demo.html`: **₹1,199**
   - Checkout additional fees in `checkout-demo.html`:
     - Platform Fee: `₹40`
     - Cash on Delivery Fee: `₹5`
     - Marketplace Fee: `₹17`
     - Additional Service Fee: `₹12`
     - **Total Additional Charges:** `₹74` (`Price Changed: +₹74`)
   - Final checkout total: **₹1,273**
2. **Timer Evidence Test (`store-demo.html`)**
   - Countdown starts at `10:00`, decrements every second, and resets to `10:00` on browser refresh (`F5`).
3. **False Positive Prevention (Negative Test Cases)**
   - Ordinary controls such as `Remember me`, `Same as billing address`, `Delivery Charges: FREE`, optional unchecked warranty, and clearly disclosed renewals are included without deceptive copy.
4. **DOM Compatibility**
   - All text is rendered as selectable semantic HTML with native `<input type="checkbox">` and `<label>` controls, plus `data-testid`, `data-pattern-id`, `data-expected-category`, and `data-expected-result` attributes.

---

## Project Structure

```text
├── public/
│   ├── images/          # Hero banner graphic
│   └── products/        # 13 studio product photographs (.jpg)
├── src/
│   ├── components/      # Navbar, ProductCard, CountdownTimer, PromoPopup, ToastContainer, Footer
│   ├── context/         # StoreContext (cart, wishlist, theme, toast, reset controls)
│   ├── data/            # products.ts (13 products) & testCases.ts (30 QA scenarios)
│   ├── pages/           # Home, StoreDemo, ProductDemo, CartDemo, CheckoutDemo, OffersDemo, AboutDemo
│   ├── utils/           # cart.ts & priceJourney.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
