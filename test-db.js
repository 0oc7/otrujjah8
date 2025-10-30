const db = require('./db');

// Test database connection and tables
console.log('Testing database connection...');

db.query('SHOW TABLES', (err, results) => {
  if (err) {
    console.error('Error:', err);
    db.end();
    return;
  }
  
  console.log('Tables in database:');
  results.forEach(row => {
    console.log('- ' + Object.values(row)[0]);
  });
  
  // Test if users table exists and has correct structure
  db.query('DESCRIBE users', (err, results) => {
    if (err) {
      console.error('Error describing users table:', err);
    } else {
      console.log('\nUsers table structure:');
      results.forEach(row => {
        console.log(`${row.Field}: ${row.Type}`);
      });
    }
    
    // Check if admin user exists
    db.query('SELECT * FROM users WHERE email = "ad9002500@gmail.com"', (err, results) => {
      if (err) {
        console.error('Error querying admin user:', err);
      } else {
        console.log('\nAdmin user found:', results.length > 0 ? 'Yes' : 'No');
        if (results.length > 0) {
          console.log('Admin user details:', results[0]);
        }
      }
      
      db.end();
    });
  });
});