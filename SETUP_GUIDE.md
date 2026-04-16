# 🍔 ByteBite - Complete Setup Guide

## 📋 Prerequisites

Before starting, ensure you have installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v8 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** (optional) - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

---

## 🗄️ Step 1: Database Setup

### 1.1 Create MySQL Database

```bash
# Open MySQL command line or MySQL Workbench
mysql -u root -p

# Run this command to create database and tables
SOURCE C:\ByteBite\DATABASE\schema.sql;

# Or manually:
CREATE DATABASE bytebite_db;
USE bytebite_db;

# Then paste contents of schema.sql file
```

### 1.2 Verify Tables

```mysql
USE bytebite_db;
SHOW TABLES;
```

You should see: `users`, `foods`, `cart`, `orders`, `order_items`

---

## 🔧 Step 2: Backend Setup

### 2.1 Install Dependencies

```bash
cd C:\ByteBite\backend
npm install
```

### 2.2 Configure Environment Variables

Edit `C:\ByteBite\backend\.env`:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=bytebite_db
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_12345
JWT_EXPIRE=7d

FRONTEND_URL=http://localhost:5173
```

⚠️ **Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL password**

### 2.3 Start Backend Server

```bash
npm start
# or for development with auto-reload:
npm run dev
```

✅ You should see:
```
╔════════════════════════════════════════╗
║     🍔 ByteBite Backend Server 🍔    ║
╚════════════════════════════════════════╝

✅ Server running on: http://localhost:5000
📡 Environment: development
🌐 Frontend URL: http://localhost:5173
```

### 2.4 Test Backend

Open your browser and visit: `http://localhost:5000/api/test`

You should see:
```json
{
  "success": true,
  "message": "🍔 ByteBite Backend API is running!",
  "timestamp": "2024-..."
}
```

---

## ⚛️ Step 3: Frontend Setup

### 3.1 Install Dependencies

```bash
cd C:\ByteBite\frontend
npm install
```

### 3.2 Configure Environment Variables

Edit `C:\ByteBite\frontend\.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ByteBite
VITE_APP_VERSION=1.0.0
```

### 3.3 Start Frontend Server

```bash
npm run dev
```

✅ Frontend will automatically open at `http://localhost:5173`

---

## ✅ Step 4: Test the Application

### 4.1 Test Authentication

1. Go to `http://localhost:5173/login`
2. Click "Sign Up" tab
3. Create account with:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
4. You'll be logged in automatically

### 4.2 Test Shopping Features

1. Go to **Menu** page
2. Click **Add to Cart** on any food item
3. Go to **Cart** page
4. Click **Place Order** and enter address
5. View order in **Orders** page

### 4.3 Test Admin Panel

1. Login with admin account (if exists in database)
2. Go to **Admin** link in navbar
3. View dashboard stats and manage food items

---

## 🚨 Common Issues & Solutions

### Issue: Database Connection Refused

**Solution:**
```bash
# Check if MySQL is running
# Windows: Search for "Services" > Find "MySQL" > Click Start
# Or restart MySQL:
net stop MySQL80
net start MySQL80
```

### Issue: Port 5000 or 5173 Already in Use

**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or run backend on different port
PORT=5001 npm start
```

### Issue: CORS Error

**Solution:**
- Update `FRONTEND_URL` in backend `.env`
- Ensure both servers are running
- Clear browser cache

### Issue: Images Not Displaying

**Solution:**
- Check if `/uploads` folder exists in backend
- Verify image paths in database
- Use placeholder images initially

---

## 📱 API Documentation

### Authentication Endpoints

```
POST   /api/auth/signup         - Register new user
POST   /api/auth/login          - Login user
GET    /api/auth/profile        - Get user profile
PUT    /api/auth/profile        - Update profile
```

### Food Endpoints

```
GET    /api/foods               - Get all foods
GET    /api/foods/:id           - Get food by ID
GET    /api/foods/categories    - Get categories
GET    /api/foods/popular       - Get popular foods
GET    /api/foods/search        - Search foods
POST   /api/foods               - Add food (admin)
PUT    /api/foods/:id           - Update food (admin)
DELETE /api/foods/:id           - Delete food (admin)
```

### Cart Endpoints

```
GET    /api/cart                - Get cart
POST   /api/cart                - Add to cart
PUT    /api/cart/:cartId        - Update quantity
DELETE /api/cart/:cartId        - Remove from cart
DELETE /api/cart                - Clear cart
GET    /api/cart/total          - Get cart total
```

### Order Endpoints

```
POST   /api/orders              - Place order
GET    /api/orders              - Get user orders
GET    /api/orders/:orderId     - Get order details
PUT    /api/orders/:orderId/status - Update status (admin)
DELETE /api/orders/:orderId     - Cancel order
```

### Admin Endpoints

```
GET    /api/admin/dashboard     - Dashboard stats
GET    /api/admin/orders        - All orders
GET    /api/admin/users         - All users
GET    /api/admin/sales-report  - Sales report
```

---

## 🎯 Demo Credentials

Use these to test without creating accounts:

```
Email: john@example.com
Password: password123
Role: User (Regular customer)

Email: admin@bytebite.com
Password: password123
Role: Admin
```

---

## 📦 Project Structure Summary

```
ByteBite/
├── backend/
│   ├── config/          - Database configuration
│   ├── controllers/      - Business logic
│   ├── middleware/       - Auth, error handling
│   ├── models/           - Database queries
│   ├── routes/           - API endpoints
│   ├── uploads/          - Image storage
│   ├── .env              - Environment config
│   ├── server.js         - Entry point
│   └── package.json      - Dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/   - Reusable UI components
│   │   ├── pages/        - Page components
│   │   ├── context/      - State management
│   │   ├── services/     - API calls
│   │   ├── styles/       - CSS files
│   │   ├── App.jsx       - Main component
│   │   └── index.jsx     - Entry point
│   ├── public/           - Static files
│   ├── .env              - Environment config
│   ├── vite.config.js    - Vite configuration
│   └── package.json      - Dependencies
│
└── DATABASE/
    └── schema.sql        - MySQL table creation
```

---

## 🚀 Deployment Preparation

### Before Deploying:

1. **Change all sensitive values:**
   - Update `JWT_SECRET` to a strong random string
   - Update database credentials
   - Update API URLs

2. **Environment Variables:**
   - Set `NODE_ENV=production`
   - Update `FRONTEND_URL` to production domain

3. **Test Production Build:**
   ```bash
   # Backend
   NODE_ENV=production npm start

   # Frontend
   npm run build
   npm run preview
   ```

4. **Database Backup:**
   ```bash
   mysqldump -u root -p bytebite_db > backup.sql
   ```

---

## ❓ Need Help?

1. Check console for error messages
2. Review `.env` files
3. Verify all servers are running
4. Clear browser cache and cookies
5. Check MySQL is running

---

**Happy Coding! 🎉**

Last Updated: April 2024
