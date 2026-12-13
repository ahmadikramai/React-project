# WOODORA

A premium furniture storefront built with React 19, Vite, Tailwind CSS v4,
React Router, Axios, Sonner and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run build
npm run preview
```

## Structure

```
src/
  components/
    common/      Buttons, headings, ratings, forms, overlays foundations
    home/        Homepage sections (hero, categories, best sellers, promo, ...)
    layout/      Header, mobile menu, footer, drawers, search, account
    products/    Product cards, grid, filters, listing, quick view
  context/       CatalogContext (products/categories) + ShopContext (cart/wishlist/UI)
  data/          Local catalogue, categories, rooms, testimonials, site content
  hooks/         Reusable hooks (scroll lock)
  pages/         Home, Shop, Category, Product, Cart, Checkout, Wishlist, About, Contact, 404
  services/      Axios instance + product/category/cart services
  utils/         Currency, pricing, filtering, storage helpers
public/
  images/        Local furniture and lifestyle photography
```

## Connecting the Laravel API

The UI never imports the mock catalogue directly — it goes through
`src/services`. Point the app at a backend with an environment file:

```bash
# .env
VITE_API_BASE_URL=http://localhost:8000/api
```

Then replace the mock bodies in `productService.js` and `categoryService.js`
with calls such as:

```js
const { data } = await api.get('/products')
return data.data
```

`src/services/cartService.js` already contains the expected cart endpoints, and
`src/services/api.js` attaches a bearer token from
`localStorage['woodora.auth.token']` when present.

The product shape expected by the UI is documented in `src/data/products.js`
(id, name, slug, category, price, originalPrice, image, gallery, highlights,
specs, rating, reviewCount, stock, featured, newArrival, createdAt, colors,
material, sku).

## Notes

- Cart and wishlist persist in `localStorage` (`woodora.cart.v1`,
  `woodora.wishlist.v1`).
- Free shipping threshold is Rs. 150,000; otherwise a Rs. 5,000 delivery
  estimate is applied. Both live in `src/utils/format.js`.
- All imagery is stored locally under `public/images` for fast, offline-safe
  loading.
