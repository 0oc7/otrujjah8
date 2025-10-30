const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all orders for a user
router.get('/user/:userId', (req, res) => {
  const userId = req.params.userId;
  const sql = 'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC';
  
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ 
        success: false,
        error: 'Internal server error' 
      });
    }
    res.json({
      success: true,
      data: results
    });
  });
});

// Get order by ID
router.get('/:id', (req, res) => {
  const orderId = req.params.id;
  const sql = 'SELECT * FROM orders WHERE id = ?';
  
  db.query(sql, [orderId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(results[0]);
  });
});

// Create new order
router.post('/', (req, res) => {
  console.log('📦 Received order request');
  console.log('Body:', JSON.stringify(req.body, null, 2));
  
  const { user_id, products, total_amount, shipping_address, payment_method } = req.body;
  
  // Validate required fields with detailed logging
  if (!user_id) {
    console.error('❌ Missing user_id');
    return res.status(400).json({ 
      success: false,
      error: 'user_id is required' 
    });
  }
  
  if (!products) {
    console.error('❌ Missing products');
    return res.status(400).json({ 
      success: false,
      error: 'products is required' 
    });
  }
  
  if (!total_amount) {
    console.error('❌ Missing total_amount');
    return res.status(400).json({ 
      success: false,
      error: 'total_amount is required' 
    });
  }
  
  if (!shipping_address) {
    console.error('❌ Missing shipping_address');
    return res.status(400).json({ 
      success: false,
      error: 'shipping_address is required' 
    });
  }
  
  if (!payment_method) {
    console.error('❌ Missing payment_method');
    return res.status(400).json({ 
      success: false,
      error: 'payment_method is required' 
    });
  }
  
  // Log the incoming order for debugging
  console.log('✅ All fields present');
  console.log('Creating order for user:', user_id);
  console.log('Products:', Array.isArray(products) ? products.length + ' items' : 'Not an array');
  console.log('Total amount:', total_amount);
  console.log('Payment method:', payment_method);
  
  const sql = 'INSERT INTO orders (user_id, products, total_amount, shipping_address, payment_method) VALUES (?, ?, ?, ?, ?)';
  const values = [
    parseInt(user_id), // Ensure it's a number
    JSON.stringify(products), 
    parseFloat(total_amount), // Ensure it's a number
    JSON.stringify(shipping_address), 
    payment_method
  ];
  
  console.log('SQL Values:', values);
  
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('❌ Database error creating order:', err.message);
      console.error('SQL Error Code:', err.code);
      console.error('SQL Error:', err.sqlMessage);
      return res.status(500).json({ 
        success: false,
        error: 'فشل حفظ الطلب: ' + err.message
      });
    }
    
    console.log('✅ Order created successfully with ID:', result.insertId);
    
    res.status(201).json({
      success: true,
      message: 'تم إنشاء الطلب بنجاح',
      data: {
        orderId: result.insertId
      }
    });
  });
});

// Update order status
router.put('/:id/status', (req, res) => {
  const orderId = req.params.id;
  const { status } = req.body;
  
  // Validate status
  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }
  
  const sql = 'UPDATE orders SET status = ? WHERE id = ?';
  
  db.query(sql, [status, orderId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order status updated successfully' });
  });
});

// Cancel order
router.put('/:id/cancel', (req, res) => {
  const orderId = req.params.id;
  const sql = 'UPDATE orders SET status = "cancelled" WHERE id = ?';
  
  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order cancelled successfully' });
  });
});

// Admin: Get all orders
router.get('/admin/all', (req, res) => {
  const sql = 'SELECT o.*, u.username, u.email FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
});

// Admin: Update order
router.put('/admin/:id', (req, res) => {
  const orderId = req.params.id;
  const { status, shipping_address, payment_method } = req.body;
  
  let sql = 'UPDATE orders SET ';
  let values = [];
  let updates = [];
  
  if (status) {
    updates.push('status = ?');
    values.push(status);
  }
  
  if (shipping_address) {
    updates.push('shipping_address = ?');
    values.push(JSON.stringify(shipping_address));
  }
  
  if (payment_method) {
    updates.push('payment_method = ?');
    values.push(payment_method);
  }
  
  if (updates.length === 0) {
    return res.status(400).json({ message: 'No fields to update' });
  }
  
  sql += updates.join(', ') + ' WHERE id = ?';
  values.push(orderId);
  
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order updated successfully' });
  });
});

// Admin: Delete order
router.delete('/admin/:id', (req, res) => {
  const orderId = req.params.id;
  const sql = 'DELETE FROM orders WHERE id = ?';
  
  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order deleted successfully' });
  });
});

module.exports = router;