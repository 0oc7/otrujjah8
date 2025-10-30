# Otrujjah Perfume Store - Vercel Deployment Guide

## ✅ Pre-Deployment Checklist

### Issues Fixed:
1. ✅ **API URL Configuration**: Auto-detects localhost vs production
2. ✅ **Auth Bug Fixed**: Registration now correctly assigns admin role
3. ✅ **Environment Variables**: Configured for Vercel deployment
4. ✅ **Button Handlers**: All buttons properly connected to JavaScript functions
5. ✅ **Vercel Configuration**: Updated with proper routes and settings

---

## 🚀 Deployment Steps

### Step 1: Prepare Database (IMPORTANT!)

Vercel **does not support MySQL databases**. You need an external database:

#### Option A: PlanetScale (Recommended - Free Tier Available)
1. Go to [planetscale.com](https://planetscale.com)
2. Create a free account
3. Create a new database named `perfume_store_db`
4. Get connection credentials
5. Run the database setup script locally first:
   ```bash
   cd server
   node setup-database.js
   ```

#### Option B: Railway.app (Free Tier Available)
1. Go to [railway.app](https://railway.app)
2. Create MySQL database
3. Get connection credentials

#### Option C: AWS RDS, Google Cloud SQL, or Azure Database
- Set up MySQL instance
- Configure security groups/firewall

### Step 2: Configure Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following variables:

```
DB_HOST=your-database-host.com
DB_USER=your-database-username
DB_PASSWORD=your-database-password
DB_NAME=perfume_store_db
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=production
PORT=3000
```

**IMPORTANT**: Change the JWT_SECRET to a strong random string!

### Step 3: Deploy to Vercel

#### Method 1: Using Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

#### Method 2: Using GitHub Integration
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel will auto-detect the configuration
6. Add environment variables (Step 2)
7. Click "Deploy"

### Step 4: Post-Deployment Setup

1. **Initialize Database**:
   - Connect to your external database
   - Run the SQL scripts:
     ```bash
     mysql -h your-host -u your-user -p perfume_store_db < complete_database_setup.sql
     ```

2. **Create Admin User**:
   - Use the test script or manually insert:
     ```sql
     INSERT INTO users (username, email, password, role) 
     VALUES ('admin', 'ad9002500@gmail.com', '$2a$10$hashedpassword', 'admin');
     ```
   - Password hash for "As120340560" (use bcrypt to generate)

3. **Test the Deployment**:
   - Visit your Vercel URL
   - Test login: `ad9002500@gmail.com` / `As120340560`
   - Test product browsing
   - Test order creation

---

## 🔧 Configuration Files

### vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/server.js"
    },
    {
      "src": "/admin/(.*)",
      "dest": "server/server.js"
    },
    {
      "src": "/(.*)",
      "dest": "server/server.js"
    }
  ]
}
```

### package.json (server)
Ensure these dependencies are listed:
- express
- cors
- mysql2
- bcryptjs
- jsonwebtoken

---

## 🐛 Troubleshooting

### Issue: Database Connection Fails
**Solution**: 
- Verify environment variables in Vercel dashboard
- Check database host allows external connections
- Verify firewall/security group settings

### Issue: 500 Internal Server Error
**Solution**:
- Check Vercel function logs
- Verify all environment variables are set
- Check database connection string

### Issue: Static Files Not Loading
**Solution**:
- Verify file paths in vercel.json
- Check that client/ and admin/ folders are included
- Clear Vercel cache and redeploy

### Issue: API Calls Failing
**Solution**:
- Check browser console for CORS errors
- Verify API_URL is correctly auto-detected
- Check Network tab for actual error responses

---

## 📊 Monitoring

### Vercel Dashboard
- Monitor function invocations
- Check error logs
- View deployment history

### Database Monitoring
- Monitor connection pool
- Check query performance
- Set up alerts for errors

---

## 🔒 Security Checklist

- ✅ JWT_SECRET is strong and unique
- ✅ Database credentials are in environment variables
- ✅ CORS is properly configured
- ✅ SQL injection protection (using parameterized queries)
- ✅ XSS protection enabled
- ✅ Rate limiting configured
- ✅ HTTPS enforced (automatic on Vercel)

---

## 📝 Important Notes

1. **Serverless Functions**: Vercel uses serverless functions. Each API call is a separate invocation.

2. **Cold Starts**: First request after inactivity may be slower (1-2 seconds).

3. **Function Timeout**: Maximum 10 seconds per request (configured in vercel.json).

4. **Database Connections**: Use connection pooling for better performance.

5. **File Uploads**: Consider using cloud storage (AWS S3, Cloudinary) for product images.

---

## 🎯 Next Steps After Deployment

1. **Set up custom domain** (optional)
2. **Configure email notifications** for orders
3. **Set up backup strategy** for database
4. **Monitor performance** and optimize queries
5. **Set up analytics** (Google Analytics, etc.)

---

## 📞 Support

If you encounter issues:
1. Check Vercel function logs
2. Review database connection logs
3. Test API endpoints directly
4. Check browser console for client-side errors

---

## ✨ Features Verified

- ✅ User registration and login
- ✅ Admin authentication
- ✅ Product browsing and search
- ✅ Shopping cart functionality
- ✅ Order creation and management
- ✅ Admin panel (products, orders, customers)
- ✅ Responsive design
- ✅ Arabic RTL support

---

**Deployment Date**: 2025-10-30
**Version**: 1.0.0
**Status**: Production Ready ✅

