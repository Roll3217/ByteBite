# 🍔 ByteBite - Quick Reference Card

## ⚡ 30-Second Setup

```bash
# 1. Backend
cd C:\ByteBite\backend
npm install
# Edit .env with MySQL credentials
npm start

# 2. Frontend (new terminal)
cd C:\ByteBite\frontend
npm install
npm run dev

# 3. Database
mysql -u root -p < C:\ByteBite\DATABASE\schema.sql
```

---

## 🔒 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| User | john@example.com | password123 |
| Admin | admin@bytebite.com | password123 |

---

## 🌐 URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend | http://localhost:5000 | 5000 |
| Database | localhost | 3306 |

---

## 📚 File Locations

| Component | Location |
|-----------|----------|
| Backend Server | `/backend/server.js` |
| Frontend App | `/frontend/src/App.jsx` |
| Database Schema | `/DATABASE/schema.sql` |
| Backend Config | `/backend/config/db.js` |
| API Routes | `/backend/routes/` |
| React Pages | `/frontend/src/pages/` |
| Styling | `/frontend/src/styles/` |

---

## 📋 Core Features Checklist

### Authentication
- [x] Signup with email/password
- [x] Login with JWT token
- [x] Password hashing (bcrypt)
- [x] Profile management
- [x] Role-based access

### Shopping
- [x] Browse all food items
- [x] Search by keyword
- [x] Filter by category
- [x] Add to cart
- [x] Manage quantities
- [x] View cart total

### Orders
- [x] Place order with address
- [x] Order status tracking
- [x] Order history
- [x] Cancel orders
- [x] Order details view

### Admin
- [x] Dashboard stats
- [x] Manage food items
- [x] View all orders
- [x] Update order status
- [x] User management

### UI/UX
- [x] Responsive design
- [x] Loading spinners
- [x] Toast notifications
- [x] Beautiful colors
- [x] Smooth animations

---

## 💾 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bytebite_db
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ByteBite
VITE_APP_VERSION=1.0.0
```

---

## 🎨 Color Palette

```css
Primary Orange:    #FF6B35
Secondary Blue:    #004E89
Accent Gold:       #F7931E
Success Green:     #28A745
Error Red:         #DC3545
Background Light:  #F8F9FA
Text Dark:         #333333
```

---

## 📦 NPM Commands

### Backend
```bash
npm install              # Install dependencies
npm start                # Start server
npm run dev              # Dev mode with auto-reload
npm list                 # List packages
```

### Frontend
```bash
npm install              # Install dependencies
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm list                 # List packages
```

---

## 🗄️ Database Commands

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE bytebite_db;
USE bytebite_db;

# View tables
SHOW TABLES;

# View table structure
DESC users;

# Backup database
mysqldump -u root -p bytebite_db > backup.sql

# Restore database
mysql -u root -p bytebite_db < backup.sql
```

---

## 🔌 API Test Examples

### Test Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123"}'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get All Foods
```bash
curl http://localhost:5000/api/foods
```

### Get Food by Category
```bash
curl "http://localhost:5000/api/foods?category=Pizza"
```

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port 5000 in use | `netstat -ano \| findstr :5000` then kill |
| MySQL won't start | Check MySQL service in Services |
| CORS Error | Verify backend URL in frontend .env |
| Images not showing | Check /uploads folder exists |
| Database connection failed | Verify DB_PASSWORD in .env |
| Token expired | Login again to get new token |

---

## 📁 Project Size

```
Backend:  ~500 KB (without node_modules)
Frontend: ~300 KB (without node_modules)
Database: ~2 MB (with sample data)
Total:    ~800 KB (production ready)
```

---

## 🎯 Next Steps

1. ✅ **Understand** - Read all code and understand flow
2. ✅ **Modify** - Add your own features
3. ✅ **Test** - Test all features thoroughly
4. ✅ **Deploy** - Follow deployment guide
5. ✅ **Share** - Add to portfolio/GitHub

---

## 🚀 Deployment Quick Links

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Render, Heroku, Railway
- **Database**: AWS RDS, DigitalOcean, Planetscale

---

## 📚 Documentation Files

- `README.md` - Main documentation
- `SETUP_GUIDE.md` - Detailed setup instructions
- `DEPLOYMENT_GUIDE.md` - Deployment & scaling
- `BRANDING.md` - UI/UX specifications
- `PROJECT_STRUCTURE.md` - Folder structure

---

## ✨ Features Highlight

🎯 **25+ API Endpoints**  
🎯 **12+ React Components**  
🎯 **3 Context Providers** (Auth, Cart, Toast)  
🎯 **5 Database Tables**  
🎯 **100% Beginner Friendly**  
🎯 **Production Ready Code**  
🎯 **Fully Responsive Design**  
🎯 **Modern UI/UX**  

---

## 💡 Pro Tips

1. **Use DevTools** - F12 to debug frontend
2. **Check Console** - Backend logs show errors
3. **Use Postman** - Test APIs easily
4. **Database Backup** - Backup before major changes
5. **Version Control** - Use Git from start
6. **Environment Variables** - Never commit .env
7. **Component Reusability** - Use more components
8. **Error Handling** - Handle all edge cases

---

## 🎓 Learning Resources

- React: https://react.dev
- Express: https://expressjs.com
- MySQL: https://dev.mysql.com/doc/
- JWT: https://jwt.io
- Vite: https://vitejs.dev

---

## 📞 Quick Support

- **Port Issues?** Check Services or use different port
- **Database Issues?** Verify credentials in .env
- **API Not Responding?** Check backend is running
- **Frontend Blank?** Check browser console for errors
- **Still Stuck?** Review SETUP_GUIDE.md

---

**Version:** 1.0.0  
**Last Updated:** April 2024  
**Status:** ✅ Ready to Use

---

**Print this card for quick reference! 🚀**
