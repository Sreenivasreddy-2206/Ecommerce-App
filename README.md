# 🛒 Ecommerce App

A full-stack Ecommerce Application built using React, Node.js, Express, and MongoDB. The application provides secure user authentication, product management, and a responsive user interface for buyers and sellers.

---

## 🚀 Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt
* Role-Based Users (Buyer / Seller)

### Products

* View Products
* Search Products
* Add Products (Backend API)
* Update Products
* Delete Products

### User Experience

* Form Validation using Zod
* Loading States
* Success Messages
* Responsive UI
* React Router Navigation

### Email Service

* Welcome Email on Registration
* Nodemailer Integration

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* React Router DOM
* Zod
* CSS

### Backend

* Node.js
* Express.js
* JWT
* bcrypt
* Nodemailer

### Database

* MongoDB Atlas
* Mongoose

---

## 📂 Project Structure

```bash
Ecommerce-App
│
├── EcommerceBackend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── Routes
│   ├── utils
│   ├── .env.example
│   └── server.js
│
└── EcommerceFrontend
    ├── public
    ├── src
    ├── assets
    └── package.json
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Sreenivasreddy-2206/Ecommerce-App.git
```

### Backend Setup

```bash
cd EcommerceBackend
npm install
```

Create `.env`

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_app_password
```

Run Backend

```bash
npm start
```

or

```bash
node server.js
```

---

### Frontend Setup

```bash
cd EcommerceFrontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

Backend runs on:

```bash
http://localhost:3000
```

---

## 🔐 Authentication Flow

1. User registers.
2. Password is hashed using bcrypt.
3. JWT token is generated.
4. Token is stored in localStorage.
5. Protected routes can use the JWT token for authorization.

---

## 📸 Screenshots

### Home Page

(Add Screenshot Here)

### Register Page

(Add Screenshot Here)

### Login Page

(Add Screenshot Here)

### Products Page

(Add Screenshot Here)

---

## 🌟 Future Enhancements

* Logout Functionality
* Protected Routes
* Shopping Cart
* Orders
* Seller Dashboard
* Admin Dashboard
* Product Image Uploads
* Payment Gateway Integration
* Wishlist
* User Profiles

---

## 👨‍💻 Author

**Sreenivas Reddy**

GitHub:
https://github.com/Sreenivasreddy-2206

---

## 📄 License

This project is developed for learning and portfolio purposes.
