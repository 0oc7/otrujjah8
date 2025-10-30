# Otrujjah Perfume Store - Troubleshooting Guide

## ✅ Server Status: WORKING

**Test Results (2025-10-30)**:
- ✅ Server starts successfully on port 3000
- ✅ Database connection successful
- ✅ Homepage loads correctly (HTTP 200)
- ✅ API endpoints working (products returned)
- ✅ Static files served properly

---

## 🔍 Common Issues & Solutions

### Issue 1: "Server won't start"

**Symptoms**:
- Error when running `npm start`
- Port already in use
- Module not found errors

**Solutions**:

1. **Check if port 3000 is already in use**:
   ```powershell
   # Find process using port 3000
   netstat -ano | findstr :3000
   
   # Kill the process (replace <PID> with actual process ID)
   taskkill /PID <PID> /F
   ```

2. **Install dependencies**:
   ```powershell
   cd server
   npm install
   ```

3. **Check Node.js version**:
   ```powershell
   node --version  # Should be v14 or higher
   ```

---

### Issue 2: "Database connection failed"

**Symptoms**:
- Error: ER_ACCESS_DENIED_ERROR
- Error: ER_BAD_DB_ERROR
- Cannot connect to MySQL

**Solutions**:

1. **Check if MySQL is running**:
   ```powershell
   # Check MySQL service status
   Get-Service -Name MySQL*
   
   # Start MySQL if stopped
   Start-Service -Name MySQL80  # Adjust name if different
   ```

2. **Verify database credentials** in `server/db.js`:
   - Host: `localhost`
   - User: `root`
   - Password: `As120340560` (or your MySQL password)
   - Database: `perfume_store_db`

3. **Create database if it doesn't exist**:
   ```powershell
   cd server
   node setup-database.js
   ```

4. **Test database connection manually**:
   ```powershell
   mysql -u root -p
   # Enter password: As120340560
   SHOW DATABASES;
   USE perfume_store_db;
   SHOW TABLES;
   ```

---

### Issue 3: "Page loads but no products showing"

**Symptoms**:
- Homepage loads but product section is empty
- Console shows API errors
- "No products found" message

**Solutions**:

1. **Check if products exist in database**:
   ```sql
   SELECT * FROM products;
   ```

2. **Check browser console** (F12):
   - Look for API errors
   - Check network tab for failed requests
   - Verify API URL is correct

3. **Add test products**:
   ```powershell
   cd server
   node add-test-products.js  # If this script exists
   ```

4. **Manually add a product via admin panel**:
   - Go to: http://localhost:3000/admin
   - Login with: ad9002500@gmail.com / As120340560
   - Click "إضافة منتج جديد"

---

### Issue 4: "Cannot login / Registration not working"

**Symptoms**:
- Login button does nothing
- Error message appears
- Redirects to wrong page

**Solutions**:

1. **Check browser console** (F12) for JavaScript errors

2. **Verify admin user exists**:
   ```sql
   SELECT * FROM users WHERE email = 'ad9002500@gmail.com';
   ```

3. **Reset admin password**:
   ```powershell
   cd server
   node reset-admin-password.js  # If this script exists
   ```

4. **Clear browser cache and cookies**:
   - Press Ctrl+Shift+Delete
   - Clear cached images and files
   - Clear cookies

5. **Try incognito/private mode**

---

### Issue 5: "Admin panel not accessible"

**Symptoms**:
- 404 error on /admin
- Blank page
- Access denied

**Solutions**:

1. **Verify admin route** in `server/server.js`:
   ```javascript
   app.use('/admin', express.static(path.join(__dirname, '../admin')));
   ```

2. **Check admin files exist**:
   ```powershell
   dir admin\index.html
   ```

3. **Access directly**:
   - Try: http://localhost:3000/admin/index.html

---

### Issue 6: "Images not loading"

**Symptoms**:
- Broken image icons
- 404 errors for images
- Product images missing

**Solutions**:

1. **Check image paths**:
   - Images should be in: `client/assets/images/products/`
   - Logo should be in: `client/assets/images/logo.png`

2. **Verify static file serving** in `server/server.js`:
   ```javascript
   app.use(express.static(path.join(__dirname, '../client')));
   ```

3. **Check file permissions**:
   - Ensure images folder is readable

---

### Issue 7: "Checkout not working"

**Symptoms**:
- Order not created
- Error on checkout page
- WhatsApp link not opening

**Solutions**:

1. **Check if user is logged in**:
   - Must be logged in to checkout
   - Check localStorage for token

2. **Verify cart has items**:
   ```javascript
   // In browser console
   console.log(localStorage.getItem('cart'));
   ```

3. **Check WhatsApp number** in `client/assets/main.js`:
   ```javascript
   WHATSAPP_NUMBER: '+201234567890'  // Update with actual number
   ```

4. **Check browser console** for errors during checkout

---

### Issue 8: "API returns 500 errors"

**Symptoms**:
- Internal Server Error
- API calls fail
- Console shows 500 status

**Solutions**:

1. **Check server logs** in terminal where server is running

2. **Check database connection**:
   - Verify MySQL is running
   - Check credentials

3. **Check for SQL errors**:
   - Look for syntax errors in queries
   - Verify table structure

4. **Restart server**:
   ```powershell
   # Stop server (Ctrl+C)
   # Start again
   cd server
   npm start
   ```

---

### Issue 9: "CORS errors in browser"

**Symptoms**:
- "Access-Control-Allow-Origin" error
- API calls blocked
- Cross-origin errors

**Solutions**:

1. **Verify CORS is enabled** in `server/server.js`:
   ```javascript
   const cors = require('cors');
   app.use(cors());
   ```

2. **Check if accessing from correct origin**:
   - Use: http://localhost:3000
   - Not: file:///

3. **Clear browser cache**

---

### Issue 10: "JavaScript not working"

**Symptoms**:
- Buttons don't respond
- Forms don't submit
- No interactivity

**Solutions**:

1. **Check browser console** (F12) for errors

2. **Verify JavaScript files load**:
   - Check Network tab
   - Look for 404 errors on .js files

3. **Check script tags** in HTML:
   ```html
   <script src="assets/main.js"></script>
   ```

4. **Try hard refresh**:
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

---

## 🧪 Testing Steps

### Quick Test Checklist:

1. **Server Test**:
   ```powershell
   cd server
   npm start
   # Should see: "Server is running on http://localhost:3000"
   ```

2. **Database Test**:
   ```powershell
   mysql -u root -p
   USE perfume_store_db;
   SHOW TABLES;
   # Should see: users, products, orders, order_items
   ```

3. **Homepage Test**:
   - Open: http://localhost:3000
   - Should see Otrujjah logo and products

4. **API Test**:
   - Open: http://localhost:3000/api/products
   - Should see JSON array of products

5. **Admin Test**:
   - Open: http://localhost:3000/admin
   - Login: ad9002500@gmail.com / As120340560
   - Should see dashboard

---

## 📊 Current Status

Based on latest tests:
- ✅ Server: **RUNNING** (Port 3000)
- ✅ Database: **CONNECTED**
- ✅ Homepage: **WORKING** (HTTP 200)
- ✅ API: **WORKING** (Products returned)
- ✅ Static Files: **SERVING**

**If you're still experiencing issues, please specify:**
1. What exactly is not working?
2. What error messages do you see?
3. What page are you trying to access?
4. What did you try to do?

---

## 🔧 Advanced Troubleshooting

### Check Server Logs:
Look at the terminal where you ran `npm start` for error messages.

### Check Browser Console:
1. Press F12
2. Go to Console tab
3. Look for red error messages
4. Copy and share the error

### Check Network Tab:
1. Press F12
2. Go to Network tab
3. Reload page
4. Look for failed requests (red)
5. Click on failed request to see details

### Check Database:
```sql
-- Check if tables exist
SHOW TABLES;

-- Check if admin user exists
SELECT * FROM users WHERE role = 'admin';

-- Check if products exist
SELECT COUNT(*) FROM products;

-- Check if orders exist
SELECT COUNT(*) FROM orders;
```

---

## 📞 Getting Help

### Information to Provide:
1. **Error message** (exact text)
2. **Browser console errors** (F12 → Console)
3. **Server logs** (terminal output)
4. **What you were trying to do**
5. **What page you were on**
6. **Browser and version**

### Useful Commands:
```powershell
# Check Node.js version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version

# Check if port 3000 is in use
netstat -ano | findstr :3000

# List running Node processes
Get-Process node
```

---

## ✅ Verification Script

Create a file `test-everything.js` in server folder:

```javascript
const mysql = require('mysql2');
const config = require('./config/env');

console.log('🧪 Testing Otrujjah Store...\n');

// Test 1: Database Connection
const connection = mysql.createConnection(config.db);
connection.connect((err) => {
  if (err) {
    console.log('❌ Database: FAILED');
    console.error(err.message);
  } else {
    console.log('✅ Database: CONNECTED');
    
    // Test 2: Check Tables
    connection.query('SHOW TABLES', (err, results) => {
      if (err) {
        console.log('❌ Tables: ERROR');
      } else {
        console.log(`✅ Tables: ${results.length} found`);
      }
      
      // Test 3: Check Products
      connection.query('SELECT COUNT(*) as count FROM products', (err, results) => {
        if (err) {
          console.log('❌ Products: ERROR');
        } else {
          console.log(`✅ Products: ${results[0].count} in database`);
        }
        
        // Test 4: Check Users
        connection.query('SELECT COUNT(*) as count FROM users', (err, results) => {
          if (err) {
            console.log('❌ Users: ERROR');
          } else {
            console.log(`✅ Users: ${results[0].count} in database`);
          }
          
          connection.end();
          console.log('\n✅ All tests complete!');
        });
      });
    });
  }
});
```

Run it:
```powershell
cd server
node test-everything.js
```

---

**Last Updated**: 2025-10-30  
**Status**: Server is running and working correctly

