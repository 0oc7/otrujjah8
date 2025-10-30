const mysql = require('mysql2/promise');

async function updateProductCategories() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔄 Updating product categories...\n');
        
        // Get all products
        const [products] = await connection.execute('SELECT id, name, type FROM products');
        
        console.log(`Found ${products.length} products to update\n`);
        
        for (const product of products) {
            let categories = [];
            const name = product.name.toLowerCase();
            const type = (product.type || '').toLowerCase();
            
            // Assign categories based on product name and type
            if (type.includes('نسائي') || type.includes('women') || name.includes('شانيل') || name.includes('chanel')) {
                categories.push('women');
            }
            
            if (type.includes('رجالي') || type.includes('men') || type.includes('male') || name.includes('سوفاج') || name.includes('sauvage')) {
                categories.push('men');
            }
            
            // Add some to wedding/bride
            if (name.includes('غابانا') || name.includes('dolce')) {
                categories.push('wedding');
            }
            
            // Add to summer for fresh scents
            if (name.includes('أزرق') || name.includes('blue') || name.includes('light')) {
                categories.push('summer');
            }
            
            // Add to occasions for luxury brands
            if (name.includes('شانيل') || name.includes('ديور') || name.includes('chanel') || name.includes('dior')) {
                categories.push('occasions');
            }
            
            // If no categories assigned, add to general categories
            if (categories.length === 0) {
                if (type.includes('نسائي') || Math.random() > 0.5) {
                    categories.push('women');
                } else {
                    categories.push('men');
                }
            }
            
            const categoriesJson = JSON.stringify(categories);
            
            await connection.execute(
                'UPDATE products SET categories = ? WHERE id = ?',
                [categoriesJson, product.id]
            );
            
            console.log(`✅ Updated product ${product.id} - ${product.name}`);
            console.log(`   Categories: ${categoriesJson}\n`);
        }
        
        console.log('✨ All products updated successfully!');
        
        // Verify the update
        const [updatedProducts] = await connection.execute('SELECT id, name, categories FROM products');
        
        console.log('\n📊 Final Category Distribution:');
        const categoryCount = {};
        updatedProducts.forEach(p => {
            if (p.categories) {
                try {
                    const cats = JSON.parse(p.categories);
                    cats.forEach(cat => {
                        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
                    });
                } catch (e) {}
            }
        });
        console.log(categoryCount);
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

updateProductCategories();
