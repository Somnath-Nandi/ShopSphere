# Capstone E‑Commerce Project

This repository is a full‑stack e‑commerce application implementing a simple online store with product browsing, cart management, user authentication, and order history.

Tech stack

- Frontend: React, Vite, CSS
- State: Redux Toolkit (slices in `store/`)
- Backend: Node.js, Express
- Database: MongoDB (accessed via `MONGO_URI`)
- Authentication: JWT-based auth

Core features

- User registration and login with JWT authentication
- Product listing and product detail pages
- Add to cart, view cart, and checkout flow (mocked orders)
- Order history page showing past orders (from `mockData/` or persisted data)

Project layout (high level)

- `e-commerce-frontend/`
  - `src/pages/` — pages: `HomePage`, `ProductListPage`, `ProductDetailPage`, `CartPage`, `CheckoutPage`, `OrderHistoryPage`, `LoginPage`, `RegisterPage`
  - `src/components/` — UI components: `Navbar`, `ProductCard`, `ProductDetail`, `LoginForm`, `RegisterForm`
  - `src/store/` — Redux slices: `authSlice.js`, `cartSlice.js`, and store setup
  - `src/api/axiosInstance.js` — Axios setup for API calls

- `ecommerce-backend/`
  - `server.js` — Express app entrypoint
  - `routes/` — route modules: `authRoutes.js`, `productRoutes.js`, `cartRoutes.js`
  - `models/` — Mongoose models: `User.js`, `Product.js`, `Cart.js`
  - `middleware/` — auth middleware and request handling
  - `config/` — DB connection in `db.js`

Notes on configuration

- The backend expects environment variables for database connection and JWT secrets (e.g., `MONGO_URI`, `JWT_SECRET`). These are not stored in the repo.

Testing and mock data

- The project includes `mockData/` used for sample orders/products during development and testing.

Summary

This capstone implements a typical small e‑commerce flow with clear separation between frontend UI and backend API, demonstrating React component structure, Redux state management, RESTful Express routes, and basic authentication and persistence patterns.

