const mysql = require('mysql2/promise');

async function checkStructure() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'As120340560',
        database: 'perfume_store_db'
    });

    try {
        const [columns] = await connection.execute('DESCRIBE products');
        
        console.log('📋 Products table structure:\n');
        columns.forEach(col => {
            console.log(`${col.Field}: ${col.Type} (${col.Null === 'YES' ? 'NULL' : 'NOT NULL'})`);
        });
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

checkStructure();
