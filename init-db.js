const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Database connection configuration
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'As120340560',
  database: 'perfume_store_db'
});

// Hash the admin password
const adminPassword = 'As120340560';
const hashedPassword = bcrypt.hashSync(adminPassword, 10);

// Check if role column exists and add it if missing
function checkAndAddRoleColumn(callback) {
  connection.query('SHOW COLUMNS FROM users LIKE "role"', (err, results) => {
    if (err) {
      console.error('Error checking role column:', err);
      callback(err);
      return;
    }
    
    if (results.length === 0) {
      // Role column doesn't exist, add it
      connection.query('ALTER TABLE users ADD COLUMN role ENUM(\'client\', \'admin\') DEFAULT \'client\'', (err, results) => {
        if (err) {
          console.error('Error adding role column:', err);
          callback(err);
          return;
        }
        console.log('Role column added to users table');
        callback(null);
      });
    } else {
      console.log('Role column already exists in users table');
      callback(null);
    }
  });
}

// Insert or update admin user
const upsertAdminUser = `
  INSERT INTO users (username, email, password, role) 
  VALUES ('admin', 'ad9002500@gmail.com', '${hashedPassword}', 'admin')
  ON DUPLICATE KEY UPDATE 
  password = VALUES(password),
  role = VALUES(role);
`;

// Create products table if it doesn't exist
const createProductsTable = `
  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    top_notes TEXT,
    middle_notes TEXT,
    base_notes TEXT,
    type ENUM('رجالي', 'نسائي', 'محايد') DEFAULT 'محايد',
    categories JSON,
    rating DECIMAL(3, 2) DEFAULT 0.00,
    reviews INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

// Create orders table if it doesn't exist
const createOrdersTable = `
  CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    products JSON NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address JSON NOT NULL,
    payment_method ENUM('cod', 'vodafone', 'instapay') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`;

// Create reviews table if it doesn't exist
const createReviewsTable = `
  CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    product_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );
`;

// Insert sample products
const insertSampleProducts = `
  INSERT IGNORE INTO products (name, description, price, image, top_notes, middle_notes, base_notes, type, categories, rating, reviews) VALUES
  ('دولتشي آند غابانا الأزرق', 'عطر رجالي فاخر من دولتشي آند غابانا بتركيز إكسترا', 1200.00, 'assets/images/products/d&g_blue.jpg', 'حمضيات، ليمون، برتقال', 'الجذر، الفلفل، النعناع', 'عنبر، مسك، خشب الأبنوس', 'رجالي', '["men", "summer", "citrus"]', 4.8, 120),
  ('شانيل رقم 5', 'أيقونة العطور النسائية من شانيل', 2500.00, 'assets/images/products/chanel_no5.jpg', 'ألدهيد، ليمون، neroli', 'الورد، الياقوت، اليرسان', 'الفانيليا، المسك، العنبر', 'نسائي', '["women", "women-luxury", "occasions", "winter", "floral"]', 4.9, 350),
  ('ديور سوفاج', 'عطر رجالي حديث من ديور', 1800.00, 'assets/images/products/dior_sauvage.jpg', 'برغموت كالابريا، الفلفل', 'الأمبراكس، الجوجوبا', 'العنبر، المسك، الخشب', 'رجالي', '["men", "men-luxury", "occasions", "wedding"]', 4.7, 280);
`;

// Execute the initialization steps
console.log('Initializing database...');

checkAndAddRoleColumn((err) => {
  if (err) {
    console.error('Error checking/adding role column:', err);
    connection.end();
    return;
  }
  
  console.log('Users table updated successfully');
  
  connection.query(upsertAdminUser, (err, results) => {
    if (err) {
      console.error('Error inserting/updating admin user:', err);
    } else {
      console.log('Admin user inserted/updated successfully');
    }
    
    connection.query(createProductsTable, (err, results) => {
      if (err) {
        console.error('Error creating products table:', err);
      } else {
        console.log('Products table ready');
      }
      
      connection.query(createOrdersTable, (err, results) => {
        if (err) {
          console.error('Error creating orders table:', err);
        } else {
          console.log('Orders table ready');
        }
        
        connection.query(createReviewsTable, (err, results) => {
          if (err) {
            console.error('Error creating reviews table:', err);
          } else {
            console.log('Reviews table ready');
          }
          
          connection.query(insertSampleProducts, (err, results) => {
            if (err) {
              console.error('Error inserting sample products:', err);
            } else {
              console.log('Sample products inserted successfully');
            }
            
            connection.end();
            console.log('Database initialization completed!');
          });
        });
      });
    });
  });
});