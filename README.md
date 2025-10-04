# FakeStore Cart (React + Vite)

A minimal React app that fetches products from the Fake Store API and lets users add/remove items in a modal cart.

## Features
- Fetch products from https://fakestoreapi.com/
- Product card: image, title, price, Add to Cart
- Prevent duplicates (alert shown)
- Live cart count in Navbar
- "Cart" opens a modal listing items with Remove buttons
- Responsive layout (Tailwind-lite via @tailwindcss/vite) + custom CSS

## Tech
- React + Vite
- Tailwind (plugin only) for light utilities
- Custom CSS for most styles

## Run
```bash
npm install
npm run dev
