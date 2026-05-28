# Aura — Premium Full-Stack E-Commerce Suite 🌌

Welcome to **Aura**, a state-of-the-art, premium full-stack E-Commerce web application. Aura is crafted with modern aesthetics, clean responsive components, and an extremely resilient dual-mode API manager that guarantees 100% operational status whether a database is running or not.

---

## 🚀 One-Click Launch

To start both the frontend application and backend API server simultaneously, simply double-click the **`start.bat`** file at the root of this project:

```bash
Double-click: start.bat
```

*This will automatically launch both services in two separate, dedicated command prompt windows so you can easily view their real-time execution logs.*

---

## 🛠️ Architecture & Setup

Aura is structured into two main components:

### 1. Backend Server (`/backend`)
- **Core Stack**: Node.js, Express, MongoDB (via Mongoose), JSON Web Tokens (JWT), and Bcrypt for secure password hashing.
- **Resiliency**: If your local MongoDB instance is not active, the backend gracefully catches the connection timeout within **2 seconds** and launches automatically in **OFFLINE mode** on **port 5000**.
- **Seed Data**: Automatically populates the database with default admin/customer accounts and luxury demo items if empty.

### 2. Frontend Application (`/frontend`)
- **Core Stack**: React, Vite, TailwindCSS (for luxury dark mode & modern UI components), React Router DOM, and Lucide React icons.
- **Dual-Mode API (`/frontend/src/api.js`)**: Real-time status checks auto-detect if the Express server is online. If offline, the client seamlessly falls back to **Client-Emulation mode**, storing products, registration, orders, and review CRUD operations entirely inside the browser's `LocalStorage`.

---

## 🔑 Default Credentials

Aura comes pre-configured with two demo accounts for testing:

### 1. Administrator Account
- **Email**: `admin@aura.com`
- **Password**: `password123`
- **Privileges**: Access to the interactive admin dashboard to create, update, and delete products, plus view customer invoices.

### 2. Customer Account
- **Email**: `john@aura.com`
- **Password**: `password123`
- **Privileges**: Full shopping experience (browse, search, filter, add to wishlist, cart checkouts, and reviews).

---

## 💻 Manual Launch Commands

If you prefer to start the servers individually from a terminal, use the following commands:

### Start the Backend Server:
```bash
cd backend
npm run dev
```
- Available at: [http://localhost:5000](http://localhost:5000)
- Health/Status check: [http://localhost:5000/api/status](http://localhost:5000/api/status)

### Start the Frontend Application:
```bash
cd frontend
npm run dev
```
- Available at: [http://localhost:3000](http://localhost:3000)

---

## 💎 Features Highlights
- **Vibrant & Harmonious Color Palette**: Bespoke deep purple (`#8b5cf6`) and metallic bronze gold (`#dfb76c`) details.
- **Glassmorphic Quick-Basket Drawer**: Slide-out shopping cart overlay with fluid animations.
- **Interactive Product Catalog**: Real-time category selector, search keywords, price bounding sliders, and multiple sort metrics (price high/low, rating, new arrivals).
- **Admin Dashboard**: Full CRUD management of the shop catalog.
- **Wishlist Portal**: Add to favorites and sync items cleanly.
