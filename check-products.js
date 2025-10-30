const mysql = require('mysql2');

// Load configuration
let config;
try {
    config = require('./config/env');
} catch (e) {
    config = {
        db: {
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'As120340560',
            database: process.env.DB_NAME || 'perfume_store_db'
        }
    };
}

const connection = mysql.createConnection(config.db);

console.log('🔍 Checking products in database...\n');

connection.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        process.exit(1);
    }
    
    console.log('✅ Connected to database\n');
    
    // Check product count
    connection.query('SELECT COUNT(*) as count FROM products', (err, results) => {
        if (err) {
            console.error('❌ Error querying products:', err.message);
            connection.end();
            process.exit(1);
        }
        
        const count = results[0].count;
        console.log(`📦 Total products in database: ${count}\n`);
        
        if (count === 0) {
            console.log('⚠️  No products found!');
            console.log('💡 Run this command to add products:');
            console.log('   node setup-database.js\n');
            connection.end();
            return;
        }
        
        // Show sample products
        connection.query('SELECT id, name, price, type, image FROM products LIMIT 10', (err, products) => {
            if (err) {
                console.error('❌ Error fetching products:', err.message);
            } else {
                console.log('📋 Sample products:\n');
                products.forEach((p, index) => {
                    console.log(`${index + 1}. ${p.name}`);
                    console.log(`   ID: ${p.id}`);
                    console.log(`   Price: ${p.price} ج.م`);
                    console.log(`   Type: ${p.type || 'N/A'}`);
                    console.log(`   Image: ${p.image || 'N/A'}`);
                    console.log('');
                });
            }
            
            // Check for products without images
            connection.query('SELECT COUNT(*) as count FROM products WHERE image IS NULL OR image = ""', (err, results) => {
                if (!err && results[0].count > 0) {
                    console.log(`⚠️  Warning: ${results[0].count} products have no image`);
                }
                
                connection.end();
                console.log('✅ Check complete!');
            });
        });
    });
});

