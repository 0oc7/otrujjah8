const db = require('./db');

// Test the authentication and order flow
async function testAuthAndOrder() {
    console.log('🔍 Testing authentication and order flow...');
    
    // Check existing users
    db.query('SELECT id, username, email, role FROM users;', (err, results) => {
        if (err) {
            console.error('❌ Database error:', err);
            db.end();
            return;
        }
        
        console.log('Existing users:');
        results.forEach(user => {
            console.log(`  ID: ${user.id}, Username: ${user.username}, Email: ${user.email}, Role: ${user.role}`);
        });
        
        // Test creating an order with user ID 7 (Test User)
        const testOrder = {
            user_id: 7,
            products: JSON.stringify([{id: 1, name: 'Test Perfume', price: 100, quantity: 1}]),
            total_amount: 150.00,
            shipping_address: JSON.stringify({
                first_name: 'Test',
                last_name: 'User',
                phone: '01234567890',
                governorate: 'Cairo',
                city: 'Cairo',
                address: 'Test Address'
            }),
            payment_method: 'cod'
        };
        
        console.log('\n📦 Creating test order...');
        const sql = 'INSERT INTO orders (user_id, products, total_amount, shipping_address, payment_method) VALUES (?, ?, ?, ?, ?)';
        const values = [
            testOrder.user_id,
            testOrder.products,
            testOrder.total_amount,
            testOrder.shipping_address,
            testOrder.payment_method
        ];
        
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error('❌ Database error:', err.message);
                console.error('SQL Error Code:', err.code);
                db.end();
                return;
            }
            
            console.log('✅ Order created successfully with ID:', result.insertId);
            
            // Verify the order was created
            db.query('SELECT * FROM orders WHERE id = ?', [result.insertId], (err, results) => {
                if (err) {
                    console.error('❌ Error fetching order:', err);
                    db.end();
                    return;
                }
                
                console.log('📋 Created order details:');
                console.log(results[0]);
                
                // Clean up - delete the test order
                db.query('DELETE FROM orders WHERE id = ?', [result.insertId], (err) => {
                    if (err) {
                        console.error('❌ Error cleaning up test order:', err);
                    } else {
                        console.log('🧹 Test order cleaned up');
                    }
                    db.end();
                });
            });
        });
    });
}

testAuthAndOrder();