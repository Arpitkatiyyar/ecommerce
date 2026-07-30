# Full Stack E-Commerce Web Application

A complete production-quality e-commerce platform built with React, Vite, Tailwind CSS, Express, Node.js, MongoDB, and Mongoose. It includes authentication, role-based access, product management, cart, checkout, order tracking, and an admin dashboard.

## Project Overview

This project provides a modern storefront for customers and a secure admin workspace for store management. Users can register, log in, browse products, manage a cart, place cash-on-delivery orders, and review order history. Admins can manage products, users, and orders while viewing live business metrics.

## Features

- JWT authentication with bcrypt password hashing
- Role-based authorization for admin and user flows
- Product catalog with search, category filter, and price sorting
- Cart management with quantity controls and automatic totals
- Checkout with validated shipping details and cash on delivery
- Order history, order details, and order status tracking
- Admin dashboard with user, product, order, and revenue totals
- Product CRUD, order management, and user listing
- Responsive UI with Tailwind CSS and toast notifications
- Global API error handling and protected routes
- Seed script with admin, users, and 20 sample products

## Tech Stack

Frontend:
- React.js
- Vite
- React Router DOM
- Tailwind CSS
- Axios
- React Hook Form
- React Hot Toast
- Context API

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors
- express-validator
- nodemon

## Folder Structure

```text
ecommerce-app/
  client/
    src/
      components/
      context/
      hooks/
      layouts/
      pages/
      services/
      utils/
      App.jsx
      main.jsx
  server/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
    server.js
    seed.js
  README.md
  .env.example
```

## Installation

### 1. Clone or open the workspace

```bash
cd d:\thiranex\ecommerce\ecommerce-app
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Install frontend dependencies

```bash
cd ..\client
npm install
```

## MongoDB Setup

1. Create a MongoDB Atlas cluster or use a local MongoDB instance.
2. Create a database named `ecommerce`.
3. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
4. Use the seed script to create the initial admin, users, products, cart, and order collections.

## Environment Variables

Use the root `.env.example` as the reference.

Backend:
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `PORT`
- `CLIENT_URL`
- `NODE_ENV`

Frontend:
- `VITE_API_URL`

## Running the Backend

```bash
cd server
npm run dev
```

Production:

```bash
npm start
```

## Running the Frontend

```bash
cd client
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Seeding the Database

```bash
cd server
npm run seed
```

Seed data includes:
- Admin user: `admin@example.com`
- Password: `Admin@123`
- 3 normal users
- 20 sample products

## API Documentation

Base URL: `/api`

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Cart
- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:id`
- `DELETE /api/cart/:id`
- `DELETE /api/cart`

### Orders
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PUT /api/orders/:id/status`

### Users
- `GET /api/users`

### Dashboard
- `GET /api/dashboard/stats`

## Screenshots

Add captured screenshots for the following views before submission:
- Home page
- Product listing page
- Product details page
- Cart page
- Checkout page
- Admin dashboard
- Admin product management
- Admin order management

## Testing Steps

1. Seed the database.
2. Start the backend and frontend servers.
3. Register a new user and log in.
4. Browse products, search, filter, and sort.
5. Add items to cart and update quantities.
6. Complete checkout with cash on delivery.
7. Log in as admin and verify product, order, and user management screens.
8. Confirm invalid tokens redirect users back to login.

## Deployment Steps

### Frontend on Vercel
1. Push the repository to GitHub.
2. Import the `client` app into Vercel.
3. Set `VITE_API_URL` to your deployed backend URL.
4. Run the Vercel build command: `npm run build`.

### Backend on Render
1. Create a new Render Web Service from the `server` folder.
2. Set the start command to `npm start`.
3. Set environment variables for `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, and `NODE_ENV=production`.
4. Ensure CORS allows the deployed frontend URL.

### MongoDB Atlas
1. Create a new Atlas cluster.
2. Add a database user and network access entry.
3. Copy the connection string into `MONGO_URI`.
4. Restart the backend after saving the updated environment variables.

## Recommended Git Commit Messages

- `chore: scaffold e-commerce project structure`
- `feat: add backend auth, products, cart, and orders`
- `feat: add admin dashboard and management APIs`
- `feat: build responsive storefront and checkout flow`
- `fix: harden auth, seed data, and API error handling`
- `docs: add setup, deployment, and testing instructions`

## Notes

The project is configured for a fully local development workflow with a MongoDB-backed API and a Vite-powered React frontend. Use the seed script before first login to populate the database with demo content.
