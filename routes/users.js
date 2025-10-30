const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all users (admin only)
router.get('/', (req, res) => {
  const sql = 'SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.json(results);
  });
});

// Get user by ID (admin only)
router.get('/:id', (req, res) => {
  const userId = req.params.id;
  const sql = 'SELECT id, username, email, role, created_at FROM users WHERE id = ?';
  
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(results[0]);
  });
});

// Update user (admin only)
router.put('/:id', (req, res) => {
  const userId = req.params.id;
  const { username, email, role } = req.body;
  
  // Validate required fields
  if (!username || !email) {
    return res.status(400).json({ message: 'Username and email are required' });
  }
  
  const sql = 'UPDATE users SET username = ?, email = ?, role = ? WHERE id = ?';
  
  db.query(sql, [username, email, role || 'client', userId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User updated successfully' });
  });
});

// Delete user (admin only)
router.delete('/:id', (req, res) => {
  const userId = req.params.id;
  const sql = 'DELETE FROM users WHERE id = ?';
  
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  });
});

module.exports = router;