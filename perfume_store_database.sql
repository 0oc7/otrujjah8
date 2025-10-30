-- Otrujjah Perfume Store Database Schema
-- Version: 1.0
-- Date: 2025-10-26

-- Create the database
CREATE DATABASE IF NOT EXISTS perfume_store_db;
USE perfume_store_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('CLIENT', 'ADMIN') DEFAULT 'CLIENT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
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

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    products JSON NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    shipping_address JSON NOT NULL,
    payment_method ENUM('COD', 'VODAFONE', 'INSTAPAY') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert admin user
-- Email: ad9002500@gmail.com
-- Password: As120340560 (hashed)
INSERT INTO users (username, email, password, role) VALUES
('admin', 'ad9002500@gmail.com', '$2a$10$8K1p/a0dURXAm7QiTRqNa.E3YPWsE1h6/GQjzN9zPAs/7tWyC8ZjO', 'ADMIN');

-- Insert sample products
INSERT INTO products (name, description, price, image, top_notes, middle_notes, base_notes, type, categories, rating, reviews) VALUES
('دولتشي آند غابانا الأزرق', 'عطر رجالي فاخر من دولتشي آند غابانا بتركيز إكسترا', 1200.00, 'assets/images/products/d&g_blue.jpg', 'حمضيات، ليمون، برتقال', 'الجذر، الفلفل، النعناع', 'عنبر، مسك، خشب الأبنوس', 'رجالي', '["men", "summer", "citrus"]', 4.8, 120),
('شانيل رقم 5', 'أيقونة العطور النسائية من شانيل', 2500.00, 'assets/images/products/chanel_no5.jpg', 'ألدهيد، ليمون، neroli', 'الورد، الياقوت، اليرسان', 'الفانيليا، المسك، العنبر', 'نسائي', '["women", "women-luxury", "occasions", "winter", "floral"]', 4.9, 350),
('ديور سوفاج', 'عطر رجالي حديث من ديور', 1800.00, 'assets/images/products/dior_sauvage.jpg', 'برغموت كالابريا، الفلفل', 'الأمبراكس، الجوجوبا', 'العنبر، المسك، الخشب', 'رجالي', '["men", "men-luxury", "occasions", "wedding"]', 4.7, 280);

-- Display success message
SELECT 'Database setup completed successfully!' AS message;