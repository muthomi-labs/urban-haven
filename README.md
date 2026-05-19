Urban Haven

> **Curated lifestyle essentials for the modern home.**  
> A React-based e-commerce storefront celebrating modern African living, built with Kenyan craftsmanship at its heart.

![Urban Haven](https://www.urbanhavenliving.com.au/cdn/shop/files/Urban_Haven_Logo-_homepage.png?v=1751433052&width=1920)

---

Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [API Reference](#api-reference)
- [Known Limitations](#known-limitations)
- [Author](#author)

---

 About

Urban Haven is a single-page e-commerce application for a Nairobi-based lifestyle boutique. It showcases curated products across five categories — Textiles, Home Décor, Wellness, Apparel, and Kitchen — sourced from artisans across Kenya.

The app was built as a summative project demonstrating advanced React concepts including:
- Component-based architecture
- Context API for global state management
- Client-side routing with React Router
- Data fetching against a simulated REST backend
- Form handling with validation
- Unit testing with Vitest and React Testing Library

---

 Features

- Product Catalogue — Browse 15 curated Kenyan products with images, descriptions, origins, and KSh pricing
- Live Search — Dynamically filter products by name, category, or origin as you type
- Category Filter — Filter by Textiles, Home Décor, Wellness, Apparel, or Kitchen
- Product Detail Page— Full product view with all specifications
- Admin: Add Product— Form to add new products to the catalogue with validation
- Admin: Edit Product — Update price and stock levels directly from the product detail page
- Responsive Design** — Works on mobile, tablet, and desktop
- Unit Tested— 13+ tests across all key components and hooks

---

Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6 |
| State Management | React Context API |
| Styling | CSS Modules |
| Backend (simulated) | JSON Server |
| Testing | Vitest, React Testing Library |
| Build Tool | Vite |
| Version Control | Git + GitHub |

---

Getting Started

Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org) v18 or higher
- npm v9 or higher

Check your versions:
```bash
node -v
npm -v
```

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/yourusername/urban-haven.git
cd urban-haven
```

**2. Install dependencies:**
```bash
npm install
```

**3. Set up environment variables:**
```bash
echo "VITE_API_URL=http://localhost:3000" > .env
```

### Running the App

You need **two terminals running at the same time.**

**Terminal 1 — Start the simulated backend:**
```bash
npx json-server --watch db.json --port 3000
```

You should see:
```
JSON Server started on PORT :3000
Resources
  http://localhost:3000/products
  http://localhost:3000/store_info
```

Terminal 2 — Start the React app:
```bash
npm run dev
```

Then open your browser at:
```
http://localhost:5173
```

---

Project Structure

```
urban-haven/
├── src/
│   ├── components/
│   │   ├── ProductTypeBanner.jsx  - Displays product type label
│   │   └── SearchBar.jsx          - Search input component
│   ├── context/
│   │   └── ProductContext.jsx     - Global product state via Context API
│   ├── hooks/
│   │   ├── useProductSearch.js    - Search + filter logic
│   │   └── useProductTypeForm.js  - Product type form state
│   ├── pages/
│   │   ├── AdminFormPage.jsx      - Add new product form
│   │   ├── HomePage.jsx           - Landing page
│   │   ├── ProductDetailPage.jsx  - Single product view + admin edit
│   │   └── ProductsPage.jsx       - Shop grid with search and filters
│   ├── styles/
│   │   ├── category-filter.css
│   │   ├── footer.css
│   │   ├── form.css
│   │   ├── global.css
│   │   ├── home-categories.css
│   │   ├── home.css
│   │   ├── layout.css
│   │   ├── navbar.css
│   │   ├── product-detail.css
│   │   ├── products.css
│   │   ├── search.css
│   │   └── variables.css
│   ├── test/
│   │   ├── App.routing.test.jsx
│   │   ├── CategoryFilter.test.jsx
│   │   ├── HomePage.test.jsx
│   │   ├── ProductForm.test.jsx
│   │   ├── productTypeDetection.test.js
│   │   ├── setup.js               # Vitest + jest-dom setup
│   │   └── useProductSearch.test.js
│   ├── utils/
│   │   └── productTypeDetection.js  # Detects and builds product type payload
│   ├── App.jsx                    # Root component and route definitions
│   └── main.jsx                   # React DOM entry point
├── .gitignore
├── db.json                        # Simulated database (15 products)
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── vite.config.js
└── vitest.config.js
```

---

## Running Tests

```bash
npm test
```

To run in watch mode (re-runs on every save):
```bash
npm test -- --watch
```

To run a specific test file:
```bash
npm test -- CategoryFilter
```

### Test Coverage

| Test File | What It Tests |
|---|---|
| `CategoryFilter.test.jsx` | Category pill click interaction |
| `HomePage.test.jsx` | Home page renders correctly |
| `ProductForm.test.jsx` | Form submission with validation |
| `productTypeDetection.test.js` | Product type detection logic |
| `useProductSearch.test.js` | Search and filter hook |
| `App.routing.test.jsx` | Page routing and navigation |

---

## API Reference

The app uses **JSON Server** as a simulated REST API reading from `db.json`.

**Base URL:** `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Fetch all products |
| GET | `/products/:id` | Fetch a single product |
| POST | `/products` | Add a new product |
| PATCH | `/products/:id` | Update a product (price, stock, etc.) |
| GET | `/store_info/1` | Fetch store information |

### Example product object

```json
{
  "id": 1,
  "name": "Maasai Shuka Woven Throw",
  "category": "Textiles",
  "origin": "Narok, Kenya",
  "price": 8500,
  "stock": 18,
  "productType": "textile",
  "material": "Handwoven cotton",
  "sizeNote": "200 × 230 cm",
  "image": "https://images.unsplash.com/..."
}
```

---

## Known Limitations

- **No authentication** — the admin form and edit functionality are open to all users. A real production app would require login.
- **Data is not persistent beyond json-server** — if `db.json` is reset, all added products are lost. A real backend with a database would solve this.
- **Images are hosted externally** — product images link to Unsplash URLs. If Unsplash is unavailable, images won't load.
- **No pagination** — all products load at once. For a large catalogue this would need to be paginated.

---

## Author

**Evans Muthomi**  
📧 muthomyevans@gmail.com  
📍 Nairobi, Kenya  

---

*Built in Nairobi as part of the Moringa School Module 3 Summative Project.*