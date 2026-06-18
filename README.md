# Food Delivery App

A full-stack food delivery web application where users can browse food items, add them to the cart, place orders, and track order status.

## Features

* User Authentication
* Browse Food Menu
* Add to Cart
* Place Orders
* Online Payment Integration
* Order Tracking
* Admin Dashboard
* Manage Food Items
* Update Order Status

## Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

## 📁 Project Structure
Food_del/
├─ admin/
│  ├─ public/
│  ├─ src/
│  │  ├─ assets/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ App.jsx
│  │  ├─ index.css
│  │  └─ main.jsx
│  ├─ .gitignore
│  ├─ eslint.config.js
│  ├─ index.html
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ README.md
│  └─ vite.config.js
├─ backend/
│  ├─ config/
│  │  └─ db.js
│  ├─ controlers/
│  │  ├─ cartController.js
│  │  ├─ foodController.js
│  │  ├─ orderController.js
│  │  └─ userController.js
│  ├─ middleware/
│  │  └─ auth.js
│  ├─ models/
│  │  ├─ foodModel.js
│  │  ├─ orderModel.js
│  │  └─ userModel.js
│  ├─ routes/
│  │  ├─ cartRoute.js
│  │  ├─ foodRoute.js
│  │  ├─ orderRoute.js
│  │  └─ userRoute.js
│  ├─ uploads/
│  ├─ .env
│  ├─ package-lock.json
│  ├─ package.json
│  └─ server.js
├─ frontend/
│  ├─ public/
│  │  ├─ favicon.svg
│  │  └─ icons.svg
│  ├─ src/
│  │  ├─ assets/
│  │  ├─ components/
│  │  ├─ context/
│  │  │  └─ StoreContext.jsx
│  │  ├─ pages/
│  │  ├─ routes/
│  │  │  └─ AppRoutes.jsx
│  │  ├─ App.jsx
│  │  ├─ index.css
│  │  └─ main.jsx
│  ├─ .gitignore
│  ├─ eslint.config.js
│  ├─ index.html
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ README.md
│  └─ vite.config.js
└─ README.md


## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Install dependencies

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd backend
npm install
```

Admin Panel:

```bash
cd admin
npm install
```

### Run the project

Backend:

```bash
npm run server
```

Frontend:

```bash
npm run dev
```

Admin:

```bash
npm run dev
```

## Environment Variables

Create a `.env` file in the backend directory and add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

## Author

Al Amin Islam

## 🌐 Live Food delevery

🔗 https://alamin-codes.github.io/portfolio/


## 💻 Github

🔗 https://github.com/alamin-codes

## 📸 App Preview

<p align="center">
  <img src="assets/contact-app.gig" width="700" />
</p>