const mysql = require('mysql2/promise');

async function fixCategories() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔧 Fixing category JSON format...\n');
        
        // Update each product with proper JSON format
        await connection.execute(
            'UPDATE products SET categories = ? WHERE id = 1',
            ['["men","wedding","summer"]']
        );
        console.log('✅ Updated product 1');
        
        await connection.execute(
            'UPDATE products SET categories = ? WHERE id = 2',
            ['["women","occasions"]']
        );
        console.log('✅ Updated product 2');
        
        await connection.execute(
            'UPDATE products SET categories = ? WHERE id = 3',
            ['["men","occasions"]']
        );
        console.log('✅ Updated product 3');
        
        await connection.execute(
            'UPDATE products SET categories = ? WHERE id = 4',
            ['["men","wedding","summer"]']
        );
        console.log('✅ Updated product 4');
        
        // Verify
        const [products] = await connection.execute('SELECT id, name, categories FROM products');
        
        console.log('\n📊 Verification:');
        products.forEach(p => {
            console.log(`${p.id}: ${p.name}`);
            console.log(`   Categories: ${p.categories}`);
            try {
                const parsed = JSON.parse(p.categories);
                console.log(`   Parsed: ${parsed.join(', ')}`);
            } catch (e) {
                console.log(`   ❌ Failed to parse!`);
            }
            console.log('');
        });
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

fixCategories();
