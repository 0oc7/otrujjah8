# 🔧 Otrujjah Store - Quick Fix Guide

## 🚨 Common Issues & Immediate Solutions

### Issue 1: Products Not Showing

**Symptoms**: Homepage loads but no products appear

**Quick Fix**:
```powershell
# Step 1: Open browser and press F12
# Step 2: Go to Console tab
# Step 3: Type this command:
ProductService.loadAll().then(r => console.log(r))

# If you see products in the response, the API is working
# If not, check database
```

**Solution A - Use Non-Minified Files**:
1. Open `client/index.html`
2. Find line with `main.min.js`
3. Change to `main.js` (remove `.min`)
4. Save and refresh browser

**Solution B - Rebuild Minified Files**:
```powershell
cd server
node build-debug.js  # Use debug build (keeps console.logs)
```

**Solution C - Check Database**:
```powershell
cd server
node check-products.js
```

---

### Issue 2: Login Not Working

**Symptoms**: Login button does nothing or shows error

**Quick Fix**:
```powershell
# Test login via browser console (F12):
AuthService.login({email: 'ad9002500@gmail.com', password: 'As120340560'}, false).then(r => console.log(r))
```

**Common Causes**:
1. **Wrong credentials** - Use: `ad9002500@gmail.com` / `As120340560`
2. **Admin user doesn't exist** - Run: `node server/setup-database.js`
3. **JavaScript not loaded** - Check browser console for errors

**Solution**:
```powershell
# Reset admin user
cd server
node reset-admin.js
```

---

### Issue 3: FAQ Not Working

**Symptoms**: Clicking FAQ questions doesn't expand answers

**Quick Fix**:
1. Open browser console (F12)
2. Type: `typeof toggleFaq`
3. If it says "undefined", the function isn't loaded

**Solution - Check Script Loading**:
```html
<!-- In your HTML file, make sure this line exists: -->
<script src="assets/main.js"></script>
<!-- NOT main.min.js if having issues -->
```

**Manual Test**:
```javascript
// In browser console:
function toggleFaq(btn) {
    const faqItem = btn?.closest('.faq-item');
    if (faqItem) {
        faqItem.classList.toggle('active');
    }
}
// Then click FAQ again
```

---

### Issue 4: Orders Not Completing

**Symptoms**: Checkout button doesn't work or shows error

**Quick Checks**:
1. **Are you logged in?** - Check top right corner for username
2. **Is cart empty?** - Add products first
3. **Are all fields filled?** - Check for red borders on inputs

**Solution**:
```powershell
# Test order creation
cd server
node test-order-creation.js
```

**Browser Console Test**:
```javascript
// Check if logged in:
console.log('Logged in:', AuthService.isAuthenticated());
console.log('User:', AppState.currentUser);

// Check cart:
console.log('Cart:', CartService.getItems());
```

---

## 🎯 Universal Quick Fixes

### Fix 1: Clear Browser Cache
```
1. Press Ctrl + Shift + Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh page (Ctrl + F5)
```

### Fix 2: Use Non-Minified Files
Change all HTML files from:
- `main.min.js` → `main.js`
- `style.min.css` → `style.css`

### Fix 3: Restart Server
```powershell
# Stop server (Ctrl + C in terminal)
cd server
npm start
```

### Fix 4: Check Database Connection
```powershell
cd server
node test-db.js
```

### Fix 5: Reinitialize Database
```powershell
cd server
node setup-database.js
```

---

## 🔍 Diagnostic Commands

### Check Everything:
```powershell
# Open diagnostic page
# Go to: http://localhost:3000/test-diagnostics.html
```

### Check Products in Database:
```sql
mysql -u root -p
USE perfume_store_db;
SELECT COUNT(*) FROM products;
SELECT * FROM products LIMIT 5;
```

### Check Users in Database:
```sql
SELECT * FROM users WHERE role = 'admin';
```

### Check if Server is Running:
```powershell
netstat -ano | findstr :3000
```

---

## 🚀 Emergency Reset

If nothing works, do a complete reset:

```powershell
# 1. Stop server (Ctrl + C)

# 2. Reset database
cd server
node setup-database.js

# 3. Clear browser data
# Press Ctrl + Shift + Delete, clear everything

# 4. Use non-minified files
# Edit client/index.html:
# Change main.min.js to main.js

# 5. Restart server
npm start

# 6. Open in incognito mode
# Press Ctrl + Shift + N
# Go to http://localhost:3000
```

---

## 📋 Checklist for Each Issue

### Products Not Showing:
- [ ] Server is running
- [ ] Database has products (`SELECT COUNT(*) FROM products`)
- [ ] Browser console shows no errors (F12)
- [ ] API returns data (`http://localhost:3000/api/products`)
- [ ] JavaScript file is loaded (check Network tab)
- [ ] Using `main.js` not `main.min.js`

### Login Not Working:
- [ ] Admin user exists in database
- [ ] Using correct credentials
- [ ] Browser console shows no errors
- [ ] API endpoint works (`/api/auth/login`)
- [ ] JavaScript file is loaded
- [ ] Cookies/LocalStorage enabled

### FAQ Not Working:
- [ ] JavaScript file is loaded
- [ ] `toggleFaq` function exists (check console)
- [ ] FAQ HTML structure is correct
- [ ] No JavaScript errors in console
- [ ] Using `main.js` not `main.min.js`

### Orders Not Completing:
- [ ] User is logged in
- [ ] Cart has items
- [ ] All required fields filled
- [ ] Database connection working
- [ ] No JavaScript errors
- [ ] API endpoint works (`/api/orders`)

---

## 🛠️ Create Missing Scripts

### Create `server/reset-admin.js`:
```javascript
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const config = require('./config/env');

const connection = mysql.createConnection(config.db);

async function resetAdmin() {
    const hashedPassword = await bcrypt.hash('As120340560', 10);
    
    connection.query(
        'UPDATE users SET password = ? WHERE email = ?',
        [hashedPassword, 'ad9002500@gmail.com'],
        (err, result) => {
            if (err) {
                console.error('Error:', err);
            } else {
                console.log('✅ Admin password reset successfully');
            }
            connection.end();
        }
    );
}

resetAdmin();
```

### Create `server/check-products.js`:
```javascript
const mysql = require('mysql2');
const config = require('./config/env');

const connection = mysql.createConnection(config.db);

connection.query('SELECT COUNT(*) as count FROM products', (err, results) => {
    if (err) {
        console.error('❌ Error:', err);
    } else {
        console.log(`✅ Products in database: ${results[0].count}`);
        
        if (results[0].count > 0) {
            connection.query('SELECT id, name, price FROM products LIMIT 5', (err, products) => {
                if (!err) {
                    console.log('\nSample products:');
                    products.forEach(p => console.log(`- ${p.name} (${p.price} ج.م)`));
                }
                connection.end();
            });
        } else {
            console.log('⚠️ No products found. Run setup-database.js to add products.');
            connection.end();
        }
    }
});
```

### Create `server/build-debug.js`:
```javascript
const fs = require('fs');

// Simply copy files without minification for debugging
console.log('Creating debug builds...');

// Copy client files
fs.copyFileSync('../client/assets/main.js', '../client/assets/main.min.js');
fs.copyFileSync('../client/assets/style.css', '../client/assets/style.min.css');
console.log('✅ Client files copied');

// Copy admin files
fs.copyFileSync('../admin/assets/main.js', '../admin/assets/main.min.js');
fs.copyFileSync('../admin/assets/style.css', '../admin/assets/style.min.css');
console.log('✅ Admin files copied');

console.log('✅ Debug build complete! All .min files are now unminified copies.');
```

---

## 📞 Still Not Working?

### Get Detailed Error Information:

1. **Open Browser Console** (F12)
2. **Go to Console tab**
3. **Copy all red errors**
4. **Check Network tab** for failed requests (red items)
5. **Check server terminal** for backend errors

### Provide This Information:
- What page are you on?
- What did you click?
- What error message do you see?
- Browser console errors (screenshot)
- Server terminal output (screenshot)

---

## ✅ Quick Test Script

Create `test-everything.html` in client folder:
```html
<!DOCTYPE html>
<html>
<head><title>Quick Test</title></head>
<body>
<h1>Quick Test</h1>
<div id="results"></div>
<script src="assets/main.js"></script>
<script>
async function test() {
    const results = document.getElementById('results');
    results.innerHTML = '<h2>Testing...</h2>';
    
    // Test 1: JavaScript loaded
    results.innerHTML += '<p>✅ JavaScript loaded</p>';
    
    // Test 2: API connection
    try {
        const products = await ProductService.loadAll();
        results.innerHTML += `<p>✅ Products loaded: ${products.products.length}</p>`;
    } catch (e) {
        results.innerHTML += `<p>❌ Products failed: ${e.message}</p>`;
    }
    
    // Test 3: Functions exist
    results.innerHTML += `<p>${typeof toggleFaq === 'function' ? '✅' : '❌'} toggleFaq exists</p>`;
    results.innerHTML += `<p>${typeof AuthService !== 'undefined' ? '✅' : '❌'} AuthService exists</p>`;
}
test();
</script>
</body>
</html>
```

Access at: `http://localhost:3000/test-everything.html`

---

**Last Updated**: 2025-10-30  
**For More Help**: Check TROUBLESHOOTING.md

