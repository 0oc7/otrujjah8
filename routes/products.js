const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all products
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM products';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
});

// Get product by ID
router.get('/:id', (req, res) => {
  const productId = req.params.id;
  const sql = 'SELECT * FROM products WHERE id = ?';
  db.query(sql, [productId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(results[0]);
  });
});

// Search products by name
router.get('/search/:name', (req, res) => {
  const name = req.params.name;
  const sql = 'SELECT * FROM products WHERE name LIKE ?';
  db.query(sql, [`%${name}%`], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
});

// Get products by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const sql = 'SELECT * FROM products WHERE categories LIKE ?';
  db.query(sql, [`%${category}%`], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
});

// Admin: Add new product
router.post('/', (req, res) => {
  const { name, description, price, image, top_notes, middle_notes, base_notes, type, categories } = req.body;
  
  // Validate required fields
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  
  const sql = 'INSERT INTO products (name, description, price, image, top_notes, middle_notes, base_notes, type, categories) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
  const values = [name, description, price, image, top_notes, middle_notes, base_notes, type || 'محايد', categories || JSON.stringify([])];
  
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    res.status(201).json({
      message: 'Product added successfully',
      productId: result.insertId
    });
  });
});

// Admin: Update product
router.put('/:id', (req, res) => {
  const productId = req.params.id;
  const { name, description, price, image, top_notes, middle_notes, base_notes, type, categories } = req.body;
  
  // Validate required fields
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  
  const sql = 'UPDATE products SET name = ?, description = ?, price = ?, image = ?, top_notes = ?, middle_notes = ?, base_notes = ?, type = ?, categories = ? WHERE id = ?';
  const values = [name, description, price, image, top_notes, middle_notes, base_notes, type || 'محايد', categories || JSON.stringify([]), productId];
  
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json({ message: 'Product updated successfully' });
  });
});

// Admin: Delete product
router.delete('/:id', (req, res) => {
  const productId = req.params.id;
  const sql = 'DELETE FROM products WHERE id = ?';
  
  db.query(sql, [productId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  });
});

module.exports = router;