const mysql = require('mysql2/promise');

async function fixCategoriesProperly() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        console.log('🔧 Fixing categories properly with JSON format...\n');
        
        // Get all products
        const [products] = await connection.execute('SELECT id, name, type, description FROM products');
        
        console.log(`Found ${products.length} products\n`);
        
        let updated = 0;
        
        for (const product of products) {
            const categories = [];
            const name = (product.name || '').toLowerCase();
            const type = product.type || '';
            const desc = (product.description || '').toLowerCase();
            const combined = `${name} ${desc}`;
            
            console.log(`\n📦 Processing: ${product.name} (ID: ${product.id})`);
            console.log(`   Type: ${type}`);
            
            // Determine categories based on type (Arabic)
            if (type === 'رجالي') {
                // Men's perfume
                categories.push('men-luxury');
                console.log('   ✅ Added: men-luxury (based on type)');
            } else if (type === 'نسائي') {
                // Women's perfume
                categories.push('women-luxury');
                console.log('   ✅ Added: women-luxury (based on type)');
            }
            
            // Check name and description for additional categories
            
            // Wedding/Bride/Groom
            if (combined.includes('عريس') || combined.includes('groom') || combined.includes('زفاف')) {
                if (type === 'رجالي') {
                    categories.push('wedding');
                    console.log('   ✅ Added: wedding (groom)');
                } else if (type === 'نسائي') {
                    categories.push('bride');
                    console.log('   ✅ Added: bride');
                }
            }
            
            // Gift
            if (combined.includes('هدية') || combined.includes('gift') || combined.includes('هدايا')) {
                categories.push('gift');
                console.log('   ✅ Added: gift');
            }
            
            // Occasions
            if (combined.includes('مناسب') || combined.includes('occasion') || combined.includes('رسمي')) {
                categories.push('occasions');
                console.log('   ✅ Added: occasions');
            }
            
            // Summer
            if (combined.includes('صيف') || combined.includes('summer') || combined.includes('منعش')) {
                categories.push('summer');
                console.log('   ✅ Added: summer');
            }
            
            // Winter
            if (combined.includes('شتاء') || combined.includes('winter') || combined.includes('دافئ')) {
                categories.push('winter');
                console.log('   ✅ Added: winter');
            }
            
            // Default categories if none found
            if (categories.length === 0) {
                if (type === 'رجالي') {
                    categories.push('men-luxury', 'occasions');
                    console.log('   ✅ Added default: men-luxury, occasions');
                } else if (type === 'نسائي') {
                    categories.push('women-luxury', 'occasions');
                    console.log('   ✅ Added default: women-luxury, occasions');
                } else {
                    categories.push('gift', 'occasions');
                    console.log('   ✅ Added default: gift, occasions');
                }
            }
            
            // Ensure at least 2 categories
            if (categories.length === 1) {
                if (!categories.includes('gift')) {
                    categories.push('gift');
                    console.log('   ✅ Added: gift (to reach minimum 2)');
                } else if (!categories.includes('occasions')) {
                    categories.push('occasions');
                    console.log('   ✅ Added: occasions (to reach minimum 2)');
                }
            }
            
            // Use JSON_ARRAY to properly insert as JSON
            const placeholders = categories.map(() => '?').join(',');
            const query = `UPDATE products SET categories = JSON_ARRAY(${placeholders}) WHERE id = ?`;
            
            await connection.execute(query, [...categories, product.id]);
            
            console.log(`   ✅ Updated with categories: [${categories.join(', ')}]`);
            updated++;
        }
        
        console.log(`\n\n📊 Summary:`);
        console.log(`✅ Updated: ${updated} products`);
        
        // Verify the results
        console.log('\n🔍 Verifying...\n');
        
        const [allProducts] = await connection.execute('SELECT id, name, type, categories FROM products');
        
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
        
        let allValid = true;
        
        allProducts.forEach(p => {
            console.log(`${p.id}. ${p.name} (${p.type})`);
            console.log(`   Raw categories: ${JSON.stringify(p.categories)}`);
            console.log(`   Type: ${typeof p.categories}`);
            
            if (Array.isArray(p.categories)) {
                console.log(`   ✅ Valid JSON array: [${p.categories.join(', ')}]`);
                p.categories.forEach(cat => {
                    if (categoryCount.hasOwnProperty(cat)) {
                        categoryCount[cat]++;
                    }
                });
            } else {
                console.log(`   ❌ NOT a JSON array!`);
                allValid = false;
            }
            console.log('');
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
        
        if (allValid) {
            console.log('\n✅ All categories are properly stored as JSON arrays!');
            console.log('🎉 Products will now appear in their respective sections!');
        } else {
            console.log('\n⚠️  Some categories are not properly formatted!');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error(error);
    } finally {
        await connection.end();
    }
}

fixCategoriesProperly();

