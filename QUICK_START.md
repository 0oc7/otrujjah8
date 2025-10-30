# Otrujjah Perfume Store - Quick Start Guide

## 🚀 Local Development

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- Git

### Setup Steps

1. **Clone the repository** (if not already done)
   ```bash
   cd d:\AI\otrojjah
   ```

2. **Install dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Set up MySQL database**
   ```bash
   # Make sure MySQL is running
   node setup-database.js
   ```
   This creates:
   - Database: `perfume_store_db`
   - Admin user: `ad9002500@gmail.com` / `As120340560`

4. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Access the application**
   - **Store**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin
   - **API**: http://localhost:3000/api

---

## 🔑 Default Credentials

### Admin Account
- **Email**: ad9002500@gmail.com
- **Password**: As120340560

### Test User (create via registration)
- Register at: http://localhost:3000/register.html

---

## 📁 Project Structure

```
otrojjah/
├── client/              # Customer-facing frontend
│   ├── assets/         # CSS, JS, images
│   ├── index.html      # Home page
│   ├── login.html      # Login page
│   ├── register.html   # Registration page
│   ├── checkout.html   # Checkout page
│   └── ...
├── admin/              # Admin panel
│   ├── assets/         # Admin CSS, JS
│   ├── index.html      # Dashboard
│   ├── products.html   # Product management
│   ├── orders.html     # Order management
│   └── ...
├── server/             # Node.js backend
│   ├── routes/         # API routes
│   ├── middleware/     # Security middleware
│   ├── config/         # Configuration
│   ├── server.js       # Main server file
│   └── db.js          # Database connection
└── vercel.json        # Vercel deployment config
```

---

## 🛠️ Common Tasks

### Build minified assets
```bash
cd server
npm run build
```

### Reset database
```bash
cd server
node reset-database.js
```

### Test database connection
```bash
cd server
node test-db.js
```

### Create test user
```bash
cd server
node create-test-user.js
```

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Add product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `GET /api/orders/user/:userId` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/admin/all` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### Users
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user (admin)

---

## 🐛 Troubleshooting

### Database Connection Error
```
Error: ER_ACCESS_DENIED_ERROR
```
**Solution**: Check MySQL credentials in `server/db.js` or set environment variables

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in server/server.js
```

### Products Not Loading
**Solution**: 
1. Check if database has products
2. Check browser console for errors
3. Verify API endpoint is accessible

### Admin Login Not Working
**Solution**:
1. Verify admin user exists in database
2. Check email is exactly: `ad9002500@gmail.com`
3. Reset password if needed

---

## 📦 Deployment

### Vercel (Recommended)
See `VERCEL_DEPLOYMENT_GUIDE.md` for detailed instructions.

**Quick Deploy**:
```bash
npm install -g vercel
vercel login
vercel
```

**Important**: You need an external MySQL database (PlanetScale, Railway, AWS RDS)

---

## ✅ Testing Checklist

Before deployment, test:
- [ ] User registration
- [ ] User login
- [ ] Admin login
- [ ] Browse products
- [ ] Search products
- [ ] Add to cart
- [ ] Checkout process
- [ ] View orders
- [ ] Admin: Add product
- [ ] Admin: Edit product
- [ ] Admin: Delete product
- [ ] Admin: View orders
- [ ] Admin: Update order status

---

## 📞 Support

### Check Logs
- Server logs: Console output
- Browser logs: F12 → Console
- Database logs: MySQL error log

### Common Issues
1. **CORS errors**: Check CORS configuration in server.js
2. **JWT errors**: Verify JWT_SECRET is set
3. **Database errors**: Check connection and table structure

---

## 🎯 Next Steps

1. ✅ Review `CODE_REVIEW_SUMMARY.md` for detailed code review
2. ✅ Read `VERCEL_DEPLOYMENT_GUIDE.md` for deployment
3. ✅ Test all functionality locally
4. ✅ Set up external database for production
5. ✅ Deploy to Vercel

---

**Version**: 1.0.0  
**Last Updated**: 2025-10-30  
**Status**: Production Ready ✅

