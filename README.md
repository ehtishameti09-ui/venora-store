# VÉNORA — Premium Fashion E-Commerce Store

> **Define Your Style. Own Your Look.**

**🔗 Live demo: [venora-fashion.vercel.app](https://venora-fashion.vercel.app)**

VÉNORA is a complete, multi-page fashion e-commerce front end for a fictional contemporary clothing brand. It is built with **React, Vite and Tailwind CSS**. It includes a full product catalogue with search, filters and sorting, product pages, a persistent shopping cart and wishlist, a demo checkout with order confirmation, and a contact page.

> **Demo project.** VÉNORA is a fictional brand made as a BS Software Engineering portfolio project. No real orders are created, no payments are processed and no card details are collected. Contact details on the site are clearly marked demo values.

---

## Screenshots

![VÉNORA home page with the editorial hero: "Style that speaks. Quality that lasts."](docs/screenshots/home.jpg)

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/featured.jpg" alt="Featured products grid with sale badges, ratings and Add to Cart buttons" />
      <p align="center"><b>Featured products</b></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/products.jpg" alt="Shop page filtered to Women, with the filter sidebar and a removable filter chip" />
      <p align="center"><b>Shop with search, filters & sorting</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/product-details.jpg" alt="Product page for the Belted Wool Trench Coat with gallery, colour and size selectors" />
      <p align="center"><b>Product details</b></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/cart.jpg" alt="Shopping bag with three items, free shipping and the VENORA10 promo code applied" />
      <p align="center"><b>Shopping bag & order summary</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/checkout.jpg" alt="Checkout form with contact details, shipping address and order summary" />
      <p align="center"><b>Demo checkout</b></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/mobile.jpg" alt="Three mobile screens: home page, product grid and product page" />
      <p align="center"><b>Fully responsive on mobile</b></p>
    </td>
  </tr>
</table>

---

## Features

| Area | What it does |
| --- | --- |
| **Home** | Announcement bar, sticky navigation, two-image editorial hero, service highlights, shop by category, 8 featured products, promotional banner, 8 new arrivals, newsletter sign-up |
| **Products** (`/products`) | 34 products in 9 categories. Live search (by name, category, description and colour), filters (category, gender, collection, price, size, colour, rating), 5 sort options, removable filter chips, "Clear all", result count, empty state, mobile filter drawer |
| **Categories** (`/categories`) | 6 large category cards, each opening the Products page with the right filter applied, plus a "browse by product type" list |
| **Product details** (`/product/:id`) | Image gallery, price with discount %, rating, colour, size and quantity selectors, size-required validation, add to cart and wishlist, details/shipping/returns tabs, related products |
| **Quick View** | Modal on every product card to choose options and add to the bag without leaving the page |
| **Cart** (`/cart`) | Lines grouped by product + size + colour, quantity +/-, remove, live subtotals, shipping rule, promo code, order summary, empty state |
| **Checkout** (`/checkout`) | Validated customer form, Cash on Delivery or demo card option (no card fields), order summary, loading state |
| **Order confirmation** | Generated demo order number, order summary and shipping address. The cart is cleared afterwards, and the confirmation survives a page refresh |
| **Wishlist** (`/wishlist`) | Save and remove items, move items to the bag (asks for a size when one is needed) |
| **Contact** (`/contact`) | Validated contact form with a success state, demo support details, business hours, social links, placeholder location, FAQ with a size guide |
| **Everywhere** | Cart and wishlist counts in the header, toast notifications, data kept in localStorage, a title and meta description per page, a 404 page, keyboard navigation and visible focus styles |

### Business rules

- **Shipping:** free when the merchandise subtotal is **above $100**, otherwise **$7.99**.
- **Promo code:** `VENORA10` gives 10% off. The newsletter reveals it after you subscribe.
- **Sizes:** a size must be chosen before anything can be added to the bag. One-size accessories are the exception.
- **Quantity:** 1–10 per cart line.

---

## Tech stack

- **React 19** with function components and hooks
- **Vite** for the dev server and production build
- **Tailwind CSS v4**, configured in `src/index.css` with `@theme` (there is no `tailwind.config.js`)
- **React Router** for client-side routing
- **Lucide React** for icons
- **Context API + `useReducer`** for global state
- **localStorage** for the cart, wishlist and promo code; **sessionStorage** for the last order

There is no backend, no API keys and nothing paid. Product photos are served by the Unsplash image CDN, and a local placeholder appears if an image ever fails to load.

---

## Getting started

**You need:** [Node.js](https://nodejs.org/) 20.19 or newer (which includes npm).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:5173)
npm run dev

# 3. Create an optimised production build in /dist
npm run build

# 4. Preview the production build locally (http://localhost:4173)
npm run preview
```

---

## Project structure

```
venora-store/
├── index.html               # HTML shell: fonts, default meta tags
├── vite.config.js           # React + Tailwind plugins
├── vercel.json              # SPA fallback so deep links work on Vercel
├── docs/screenshots/        # Images used in this README
├── public/
│   ├── favicon.svg
│   └── images/placeholder.svg   # shown if a product image fails to load
└── src/
    ├── main.jsx             # Entry point: router + context providers
    ├── App.jsx              # Route table (pages are lazy-loaded)
    ├── index.css            # Design system: colours, fonts, buttons, form styles
    ├── components/          # Reusable UI (Navbar, Footer, ProductCard, ProductFilters, …)
    ├── pages/               # One component per route (Home, Products, Cart, Checkout, …)
    ├── context/             # CartContext, WishlistContext, ToastContext, QuickViewContext
    ├── data/                # products.js (catalogue), categories.js
    ├── hooks/               # useLocalStorage, usePageMeta, useDialog
    └── utils/               # pricing, filters, search, validation, formatting, images, orders
```

---

## How it works (key implementation decisions)

### 1. Global state with Context + `useReducer`
The cart is needed in many places: the header badge, product cards, the cart page and checkout. Passing it down through props would be messy, so `CartContext` provides it to the whole app. Every change goes through one reducer (`ADD_ITEM`, `UPDATE_QUANTITY`, `REMOVE_ITEM`, `CLEAR_CART`), which keeps the update logic in one predictable place.

Each cart line is keyed by **product + size + colour**. The same T-shirt in two sizes therefore appears as two lines, and adding an identical item again increases the quantity instead of duplicating the line.

### 2. Persistence with localStorage
The cart and wishlist are saved on every change and restored on start-up (`hooks/useLocalStorage.js`). Saved data is shape-checked when it is loaded, so corrupted or outdated storage falls back to an empty cart instead of crashing the app.

### 3. Filters live in the URL
The Products page stores every filter in the query string, for example `/products?gender=women&category=dresses&sort=price-asc`. This means:
- the Home and Categories pages can link straight to a filtered view;
- refreshing, bookmarking and sharing keep the same results;
- the browser's Back button works naturally.

The filtering and sorting code lives in `utils/filters.js` as pure functions, separate from React, which keeps it easy to read and test.

The search box keeps its own state and updates the URL **250 ms after you stop typing** (a debounce). Binding the input directly to the URL dropped keystrokes when typing quickly, because each URL change is processed as a navigation. This bug was found by automated testing and fixed.

### 4. One source of truth for prices
`utils/pricing.js` → `calculateTotals()` computes the subtotal, discount, shipping and total. The Cart, Checkout and Confirmation pages all use it, so they can never disagree. Totals are rounded to whole cents to avoid floating-point results like `0.30000000000000004`.

### 5. Never guessing a size
**Add to Cart** on a product card opens Quick View when the product has sizes, so the shopper picks one. One-size accessories are added straight away. The product page shows an error if no size is selected.

### 6. Performance
- Pages other than Home are **code-split** with `React.lazy`, so they only load when visited.
- Images are **lazy-loaded** and served at the right size through a responsive `srcSet`.
- Derived data, such as filtered products and totals, is memoised with `useMemo`.

### 7. Accessibility
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page, and labelled forms.
- Modals and drawers trap focus, close with **Esc**, and return focus to where it was (`hooks/useDialog.js`).
- A "Skip to main content" link, visible focus outlines, `aria-live` announcements for toasts and results, and descriptive image `alt` text.
- Colour contrast: two text colours are slightly darker than the original brief so that small text meets WCAG AA. Grey `#777777` became `#6B6B6B` (body text) and the gold `#A58A68` became `#7D6446` (small accent text). The original gold is still used for decoration and large text.

### Design system
| Token | Value | Used for |
| --- | --- | --- |
| `white` | `#FFFFFF` | Primary background |
| `cream` | `#F5F5F2` | Secondary background |
| `ink` | `#171717` | Primary text, primary buttons |
| `muted` | `#6B6B6B` | Secondary text |
| `accent` | `#A58A68` | Brand accent, stars, decoration |
| `accent-dark` | `#7D6446` | Small accent text, focus ring |
| `line` | `#E5E5E5` | Borders |

Headings use **Playfair Display** and body text uses **Inter** (both from Google Fonts). Buttons use a subtle 2px radius.

---

## Manual testing checklist

1. **Navigation:** every header and footer link opens the right page, and the active link is highlighted.
2. **Search:** click the search icon and type "hoodie". Suggestions appear, and Enter opens the results.
3. **Filters:** on `/products`, combine Women + Dresses + a price range, remove a chip, then use "Clear all".
4. **Sorting:** try each sort option and check that prices or dates are in order.
5. **Product page:** click **Add to Cart** without a size to see the error. Then choose a size, colour and quantity and add it.
6. **Cart:** change quantities and remove items. Shipping switches between free and $7.99 around $100. Apply `VENORA10`.
7. **Persistence:** refresh the page. The cart and wishlist are still there.
8. **Checkout:** submit the empty form to see the errors. Then fill it in correctly, place the order, and check the confirmation page and the empty cart.
9. **Wishlist:** save items with the heart and move them to the bag.
10. **Contact and newsletter:** try invalid and then valid input.
11. **Responsive:** use the browser dev tools at 375px, 768px, 1024px and 1440px. There should be no horizontal scrolling.

---

## Deploying to Vercel (free)

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Open http://localhost:5173 and check that everything works.

### 3. Build the project
```bash
npm run build
```
The build must finish without errors. You can check the result with `npm run preview`.

### 4. Create a GitHub repository
Sign in to [github.com](https://github.com) → **New repository** → name it `venora-store` → leave "Add a README" **unchecked** (this project already has one) → **Create repository**.

### 5. Push the project to GitHub
In the project folder:
```bash
git init
git add .
git commit -m "Initial commit: VÉNORA fashion store"
git branch -M main
git remote add origin https://github.com/<your-username>/venora-store.git
git push -u origin main
```
`.gitignore` already excludes `node_modules/` and `dist/`.

### 6. Import the repository into Vercel
Sign in to [vercel.com](https://vercel.com) with GitHub → **Add New… → Project** → find `venora-store` → **Import**.

### 7. Deploy the website
Vercel detects **Vite** automatically. Keep the defaults:
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: **none needed**

Click **Deploy**. After about a minute you'll get a live URL such as `https://venora-store.vercel.app`.

### 8. Test the live deployment
- Open a deep link directly, e.g. `https://<your-app>.vercel.app/products?category=shoes`, and **refresh** it. It should load, not show a 404. (`vercel.json` sends every route to `index.html` so React Router can handle it.)
- Run through the manual testing checklist above on your phone as well as your computer.
- Every later `git push` to `main` redeploys automatically.

---

## Credits

- Product and lifestyle photography: [Unsplash](https://unsplash.com) (free to use under the Unsplash License).
- Icons: [Lucide](https://lucide.dev). Social icons are simple inline SVGs.
- Fonts: [Google Fonts](https://fonts.google.com) — Playfair Display and Inter.

VÉNORA is a fictional brand. Any resemblance to a real company is unintended.
