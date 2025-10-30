const mysql = require('mysql2/promise');

async function checkProductCategories() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('📊 Checking product categories...\n');
        
        const [products] = await connection.execute('SELECT id, name, categories FROM products LIMIT 20');
        
        console.log('Total products in database:', products.length);
        console.log('\n--- Product Categories ---\n');
        
        products.forEach(product => {
            console.log(`ID: ${product.id}`);
            console.log(`Name: ${product.name}`);
            console.log(`Categories: ${product.categories || 'NULL'}`);
            console.log('---');
        });
        
        // Count products by category
        const categoryCount = {};
        products.forEach(p => {
            if (p.categories) {
                try {
                    const cats = JSON.parse(p.categories);
                    cats.forEach(cat => {
                        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
                    });
                } catch (e) {
                    console.error('Failed to parse categories for product', p.id);
                }
            }
        });
        
        console.log('\n📈 Category Distribution:');
        console.log(categoryCount);
        
        // Check if any products have empty categories
        const emptyCategories = products.filter(p => !p.categories || p.categories === '[]');
        if (emptyCategories.length > 0) {
            console.log(`\n⚠️ ${emptyCategories.length} products have no categories!`);
            console.log('These products will not show on category pages.');
        }
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

checkProductCategories();
