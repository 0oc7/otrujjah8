const mysql = require('mysql2/promise');

async function checkStructure() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔍 Checking database structure...\n');
        
        // Check table structure
        const [columns] = await connection.execute('DESCRIBE products');
        
        console.log('📋 Products table structure:\n');
        columns.forEach(col => {
            console.log(`${col.Field}: ${col.Type} (${col.Null === 'YES' ? 'NULL' : 'NOT NULL'})`);
        });
        
        // Check all products
        const [products] = await connection.execute('SELECT * FROM products');
        
        console.log(`\n📦 Total products: ${products.length}\n`);
        
        products.forEach((p, i) => {
            console.log(`${i+1}. Product ID: ${p.id}`);
            console.log(`   Name: ${p.name}`);
            console.log(`   Type: ${p.type || 'NULL'}`);
            console.log(`   Categories (raw): ${p.categories || 'NULL'}`);
            console.log(`   Categories (type): ${typeof p.categories}`);
            
            if (p.categories) {
                try {
                    const parsed = JSON.parse(p.categories);
                    console.log(`   Categories (parsed): ${parsed.join(', ')}`);
                } catch (e) {
                    console.log(`   ❌ Failed to parse as JSON`);
                }
            }
            console.log('');
        });
        
        await connection.end();
    } catch (error) {
        console.error('❌ Error:', error.message);
        await connection.end();
    }
}

checkStructure();

