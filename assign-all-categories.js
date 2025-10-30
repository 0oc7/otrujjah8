const mysql = require('mysql2/promise');

async function assignAllCategories() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔧 Assigning categories to ALL products...\n');
        
        // Get all products
        const [products] = await connection.execute('SELECT id, name, type, description FROM products');
        
        console.log(`Found ${products.length} products\n`);
        
        let updated = 0;
        let skipped = 0;
        
        for (const product of products) {
            const categories = [];
            const name = (product.name || '').toLowerCase();
            const type = (product.type || '').toLowerCase();
            const desc = (product.description || '').toLowerCase();
            const combined = `${name} ${type} ${desc}`;
            
            // Determine categories based on product name, type, and description
            
            // Gender-based categories
            if (combined.includes('رجال') || combined.includes('men') || combined.includes('رجالي') || type.includes('men')) {
                categories.push('men-luxury');
            }
            if (combined.includes('نسائ') || combined.includes('women') || combined.includes('نساء') || type.includes('women')) {
                categories.push('women-luxury');
            }
            
            // Occasion-based categories
            if (combined.includes('عريس') || combined.includes('groom') || combined.includes('زفاف رجال')) {
                categories.push('wedding');
            }
            if (combined.includes('عروس') || combined.includes('bride') || combined.includes('زفاف نساء')) {
                categories.push('bride');
            }
            if (combined.includes('هدية') || combined.includes('gift') || combined.includes('هدايا')) {
                categories.push('gift');
            }
            if (combined.includes('مناسب') || combined.includes('occasion') || combined.includes('رسمي')) {
                categories.push('occasions');
            }
            
            // Season-based categories
            if (combined.includes('صيف') || combined.includes('summer') || combined.includes('منعش')) {
                categories.push('summer');
            }
            if (combined.includes('شتاء') || combined.includes('winter') || combined.includes('دافئ')) {
                categories.push('winter');
            }
            
            // If no specific categories found, assign based on type or default categories
            if (categories.length === 0) {
                // Default assignment based on type
                if (type.includes('men') || type.includes('رجال')) {
                    categories.push('men-luxury', 'occasions');
                } else if (type.includes('women') || type.includes('نساء')) {
                    categories.push('women-luxury', 'occasions');
                } else {
                    // Default categories for products without clear type
                    categories.push('gift', 'occasions');
                }
            }
            
            // Ensure every product has at least 2 categories for better visibility
            if (categories.length === 1) {
                if (!categories.includes('gift')) {
                    categories.push('gift');
                } else if (!categories.includes('occasions')) {
                    categories.push('occasions');
                }
            }
            
            // Update the product with categories
            const categoriesJson = JSON.stringify(categories);
            
            await connection.execute(
                'UPDATE products SET categories = ? WHERE id = ?',
                [categoriesJson, product.id]
            );
            
            console.log(`✅ Product ${product.id}: ${product.name}`);
            console.log(`   Categories: ${categories.join(', ')}`);
            updated++;
        }
        
        console.log(`\n📊 Summary:`);
        console.log(`✅ Updated: ${updated} products`);
        console.log(`⏭️  Skipped: ${skipped} products`);
        
        // Verify the results
        console.log('\n🔍 Verifying category distribution...\n');
        
        const [allProducts] = await connection.execute('SELECT id, name, categories FROM products');
        
        const categoryCount = {
            'gift': 0,
            'wedding': 0,
            'bride': 0,
            'summer': 0,
            'winter': 0,
            'women-luxury': 0,
            'men-luxury': 0,
            'occasions': 0
        };
        
        allProducts.forEach(p => {
            if (p.categories) {
                try {
                    const cats = JSON.parse(p.categories);
                    cats.forEach(cat => {
                        if (categoryCount.hasOwnProperty(cat)) {
                            categoryCount[cat]++;
                        }
                    });
                } catch (e) {
                    console.error(`Failed to parse categories for product ${p.id}`);
                }
            }
        });
        
        console.log('📈 Category Distribution:');
        console.log(`🎁 Gift: ${categoryCount['gift']} products`);
        console.log(`💍 Wedding (Groom): ${categoryCount['wedding']} products`);
        console.log(`👰 Bride: ${categoryCount['bride']} products`);
        console.log(`☀️  Summer: ${categoryCount['summer']} products`);
        console.log(`❄️  Winter: ${categoryCount['winter']} products`);
        console.log(`👗 Women Luxury: ${categoryCount['women-luxury']} products`);
        console.log(`🤵 Men Luxury: ${categoryCount['men-luxury']} products`);
        console.log(`🎉 Occasions: ${categoryCount['occasions']} products`);
        
        console.log('\n✅ All products now have categories!');
        console.log('🎉 Products will now appear in their respective sections!');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error(error);
    } finally {
        await connection.end();
    }
}

assignAllCategories();

