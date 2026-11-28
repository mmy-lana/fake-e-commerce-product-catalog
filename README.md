# Fake E-Commerce Product Catalog (No Cart)

A fast, clean, and responsive retail product catalog application inspired by Shopify's modern design aesthetic. Built with React, TypeScript, Ant Design, and FakeStoreAPI.

**Live Demo:** [https://fake-e-commerce-product-catalog.vercel.app](https://fake-e-commerce-product-catalog.vercel.app)

---

## What Is This?
A lightweight, frontend-only product catalog application designed to display items with high-fidelity UI, responsive grids, category filtering, keyword searching, price/rating sorting, and interactive product detail modals.

## Why Was This Created?
* **Clean Frontend Architecture:** Built using **Atomic & Domain-Driven Design** principles and **SOLID** software practices in React.
* **Minimalist Retail Design:** Delivers a modern Shopify-inspired UI experience focused on clarity, performance, and accessibility without shopping cart complexity.
* **Performance Optimized:** Configured with custom vendor chunking, code splitting, and optimized asset bundling using Vite and Ant Design.

## Where Do We Get Data From?
All catalog data, categories, prices, ratings, and product imagery are dynamically fetched in real-time from **[FakeStoreAPI](https://fakestoreapi.com/)** — a free, open-source RESTful API designed for testing e-commerce frontend applications.

---

## Key Features
* **Real-time Search:** Instantly filter products by title or description.
* **Category Filter:** Browse across categories (Electronics, Jewelery, Men's & Women's Clothing).
* ↕ **Smart Sorting:** Order products by price (Low to High / High to Low) or rating.
* **Product Detail Modal:** Interactive modal displaying the product description and rating summary (sample catalog data from the FakeStoreAPI).
* **Responsive Layout:** Grid layout built with Ant Design for seamless desktop and mobile experiences.

---

## Tech Stack
* **Framework:** React + Vite + TypeScript
* **UI Framework:** Ant Design (antd v6) + `@ant-design/icons`
* **HTTP Client:** Axios
* **Deployment:** Vercel

---

## Project Structure
```text
src/
├── components/         # Reusable UI primitives (Atoms, Molecules)
│   ├── atoms/          # Base loaders, error alerts
│   └── molecules/      # Search bar, input controls
├── features/           # Domain-driven feature modules
│   ├── categories/     # Category API & filter components
│   └── products/       # Product cards, grids, modals, hooks, types
├── services/           # Axios API client & interceptors
├── types/              # Common TypeScript definitions
└── utils/              # Currency formatting & helper functions
```

---

## Quick Start (Local Development)

**Prerequisites:** [Node.js](https://nodejs.org/) `^20.19 || >=22.12` (required by Vite 8) and npm.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mmy-lana/fake-e-commerce-product-catalog.git
   cd fake-e-commerce-product-catalog
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Other useful commands:**
   ```bash
   npm run lint      # run ESLint over the project
   npm test          # run the Vitest suite (jsdom)
   npm run preview   # serve the production build locally
   ```

---

## License

Released under the **MIT License** — see the [LICENSE](LICENSE) file for details.
Copyright (c) 2026 Muhammad Maulana Yusuf.

## Asset Attribution

* **Favicon** (`public/favicon.svg`): first-party monogram graphic created for this project; it replaces the original scaffold glyph, whose provenance could not be established.
* **Product images & catalog data:** hot-linked at runtime from [FakeStoreAPI](https://fakestoreapi.com/) — not stored in this repository.
