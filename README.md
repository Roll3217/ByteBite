# 🍔 ByteBite - Complete Food Delivery Web Application

**"Bytes of Taste - Get Your Favorite Food Delivered Fast!"**

A full-stack, production-ready food delivery web application built with React.js, Node.js, and MySQL. Perfect for portfolios, learning, or as a base for a real startup!

---

## 🎯 Features Implemented

### ✅ Authentication System
- User signup/login with JWT tokens
- Password hashing using bcrypt
- Role-based access (User/Admin)
- Profile management

### ✅ User Features
- Browse 1000+ food items
- Search & filter by category
- Shopping cart with quantity management
- Place orders with delivery address
- View order history & status
- User profile & settings

### ✅ Admin Features
- Comprehensive dashboard with stats
- Add/Edit/Delete food items
- Image upload for food items
- Manage all orders
- View user analytics
- Revenue tracking

### ✅ Cart System
- Add/remove items
- Update quantities
- Calculate totals with tax
- Persistent storage (localStorage)
- Cart badge in navbar

### ✅ Order Management
- Place orders with address
- Real-time order status (Pending → Preparing → Delivered)
- Order history with details
- Cancel orders if pending

### ✅ Modern UI/UX
- Responsive design (Mobile + Desktop)
- Beautiful color scheme inspired by Swiggy/Zomato
- Loading spinners
- Toast notifications (Success, Error, Warning, Info)
- Smooth animations & transitions
- Clean, intuitive interface

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool (⚡ Lightning fast)
- **React Router v6** - Navigation
- **Axios** - HTTP client
- **Context API** - State management (no Redux needed!)
- **CSS3** - Beautiful styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MySQL 2** - Database with connection pooling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload (images)
- **CORS** - Cross-origin handling
- **Helmet** - Security headers

### Database
- **MySQL 8** - Relational database
- **Connection Pool** - Optimized connections
- **Indexes** - Fast queries

---

## 📁 Project Structure

```
ByteBite/
│
├── backend/                          # Node.js + Express Server
│   ├── config/db.js                 # MySQL connection
│   ├── controllers/                 # Business logic
│   │   ├── authController.js
│   │   ├── foodController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── adminController.js
│   ├── middleware/                  # Auth & error handling
│   ├── models/                      # Database queries
│   ├── routes/                      # API endpoints
│   │   ├── auth.js
│   │   ├── foods.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── admin.js
│   ├── uploads/                     # Food images
│   ├── .env                         # Environment variables
│   ├── server.js                    # Entry point
│   └── package.json
│
├── frontend/                         # React + Vite App
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FoodCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Loading.jsx
│   │   │   └── Toast.jsx
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── ShoppingCart.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/                 # State management
│   │   │   ├── AuthContext.jsx
│   │   │   ├── CartContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── services/                # API calls
│   │   │   └── api.js
│   │   ├── styles/                  # CSS files
│   │   │   ├── global.css
│   │   │   ├── Navbar.css
│   │   │   ├── Home.css
│   │   │   ├── Menu.css
│   │   │   └── ... (more styles)
│   │   ├── App.jsx                  # Main component
│   │   └── index.jsx                # Entry point
│   ├── public/index.html
│   ├── .env
│   ├── vite.config.js
│   └── package.json
│
├── DATABASE/
│   └── schema.sql                   # MySQL table creation
│
├── SETUP_GUIDE.md                   # Installation guide
├── DEPLOYMENT_GUIDE.md              # Deployment instructions
├── BRANDING.md                      # UI/UX specifications
└── README.md                        # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MySQL 8+
- npm/yarn

### 1. Clone & Setup Database

```bash
# Create database and tables
mysql -u root -p < DATABASE/schema.sql
```

### 2. Start Backend

```bash
cd backend
npm install
# Edit .env with your database credentials
npm start
# Backend runs on http://localhost:5000
```

### 3. Start Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend opens at http://localhost:5173
```

### 4. Test Application

🎉 Everything is running! Visit http://localhost:5173

**Demo Credentials:**
- Email: john@example.com
- Password: password123

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
```
POST   /auth/signup         Register new user
POST   /auth/login          Login user
GET    /auth/profile        Get profile (Auth required)
PUT    /auth/profile        Update profile (Auth required)
```

### Food Endpoints
```
GET    /foods               Get all foods
GET    /foods/:id           Get food details
GET    /foods/search?query=pizza    Search foods
GET    /foods/categories    Get all categories
GET    /foods/popular       Get popular foods
POST   /foods               Add food (Admin only)
PUT    /foods/:id           Update food (Admin only)
DELETE /foods/:id           Delete food (Admin only)
```

### Cart Endpoints
```
GET    /cart                Get cart items (Auth required)
POST   /cart                Add to cart (Auth required)
PUT    /cart/:cartId        Update quantity (Auth required)
DELETE /cart/:cartId        Remove item (Auth required)
GET    /cart/total          Get cart total (Auth required)
```

### Order Endpoints
```
POST   /orders              Place order (Auth required)
GET    /orders              Get user orders (Auth required)
GET    /orders/:id          Get order details (Auth required)
DELETE /orders/:id          Cancel order (Auth required)
PUT    /orders/:id/status   Update status (Admin only)
```

### Admin Endpoints
```
GET    /admin/dashboard     Dashboard stats (Admin only)
GET    /admin/orders        All orders (Admin only)
GET    /admin/users         All users (Admin only)
```

---

## 🎨 UI Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Orange | #FF6B35 | Buttons, CTAs |
| Secondary Blue | #004E89 | Header, Navigation |
| Accent Gold | #F7931E | Highlights, Icons |
| Success Green | #28A745 | Success messages |
| Error Red | #DC3545 | Errors, Validation |
| Light Gray | #F8F9FA | Backgrounds |

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('user', 'admin'),
  created_at TIMESTAMP
);
```

### Foods Table
```sql
CREATE TABLE foods (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150),
  description TEXT,
  price DECIMAL(10, 2),
  category VARCHAR(50),
  image_url VARCHAR(255),
  is_available BOOLEAN,
  created_at TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  total DECIMAL(10, 2),
  status ENUM('pending', 'preparing', 'delivered', 'cancelled'),
  address TEXT,
  created_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT,
  food_id INT,
  quantity INT,
  price DECIMAL(10, 2),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (food_id) REFERENCES foods(id)
);
```

---

## 🔐 Security Features

✅ **JWT Authentication** - Secure token-based auth  
✅ **Password Hashing** - bcrypt with 10 salt rounds  
✅ **Input Validation** - Server-side validation  
✅ **CORS Protection** - Cross-origin requests allowed only from frontend  
✅ **Helmet.js** - Security headers  
✅ **Environment Variables** - Sensitive data protected  
✅ **SQL Injection Prevention** - Parameterized queries  
✅ **Rate Limiting Ready** - Can add per-endpoint  

---

## 📈 Performance Optimizations

- ✅ React Functional Components with Hooks
- ✅ Code Splitting & Lazy Loading
- ✅ Database Connection Pooling
- ✅ Query Optimization with Indexes
- ✅ Caching Ready (can add Redis)
- ✅ Image Optimization
- ✅ Gzip Compression Ready
- ✅ FastEst Build Time (Vite)

---

## 🚀 Deployment Ready

### Frontend
- Vercel, Netlify, GitHub Pages
- Production build: `npm run build`

### Backend
- Render, Heroku, AWS, DigitalOcean
- Docker ready configuration

### Database
- AWS RDS, DigitalOcean Managed DB
- Automated backups

---

## 🎓 Learning Outcomes

After building ByteBite, you'll understand:

✅ Full-stack web development  
✅ RESTful API design  
✅ Database normalization  
✅ Authentication & authorization  
✅ Component-based architecture  
✅ State management with Context API  
✅ Responsive design  
✅ Error handling  
✅ Testing best practices  
✅ Deployment pipelines  

---

## 🐛 Troubleshooting

### Backend won't start?
```bash
# Check MySQL is running
# Clear node_modules and reinstall
rm -rf node_modules
npm install
# Check .env variables
```

### Frontend won't connect to backend?
```bash
# Verify backend is running on port 5000
# Check VITE_API_URL in .env
# Check CORS settings in backend
```

### Images not displaying?
```bash
# Ensure uploads folder exists
# Check image paths in database
# Verify backend is serving static files
```

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for more help.

---

## 📞 Support & Community

- 📧 Email: support@bytebite.com
- 🐛 Report bugs on GitHub Issues
- 💬 Join our Discord community
- 📖 Read full documentation in docs/

---

## 📈 Roadmap

### V1.0 (Current)
- ✅ Core features
- ✅ User authentication
- ✅ Food browsing & ordering
- ✅ Admin dashboard

### V1.1 (Planned)
- 🔄 Payment gateway integration
- 🔄 Email notifications
- 🔄 Rating & reviews
- 🔄 Coupon system

### V2.0 (Future)
- 🔄 Real-time tracking
- 🔄 Mobile app (React Native)
- 🔄 AI recommendations
- 🔄 Multi-language support

---

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes!

---

## 🙏 Credits

Built with ❤️ as a demonstration of modern web development practices.

Inspired by popular apps like Swiggy, Zomato, and UberEats.

---

## 📊 Stats

- **Frontend Components**: 12+
- **Backend Endpoints**: 25+
- **Database Tables**: 5
- **Lines of Code**: 5000+
- **CSS Styling**: 2000+ lines
- **Documentation**: 100+ pages

---

## 🎯 What's Next?

1. **Study the code** - Understand each component
2. **Make modifications** - Add your own features
3. **Deploy it** - Get it live on the internet
4. **Build your portfolio** - Add to GitHub
5. **Contribute** - Help improve the project

---

**Ready to start?** Follow [SETUP_GUIDE.md](./SETUP_GUIDE.md) 🚀

**Want to deploy?** Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 🌐

**Need more details?** See [BRANDING.md](./BRANDING.md) 🎨

---

**Last Updated:** April 9, 2024  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

---

**Happy Coding! 🍔💻✨**
