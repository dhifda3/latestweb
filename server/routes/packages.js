const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all packages
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    let query = 'SELECT * FROM packages WHERE is_active = true';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (featured === 'true') {
      query += ' AND is_featured = true';
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Fetch packages error:', error);
    res.status(500).json({ success: false, message: 'Error fetching packages' });
  }
});

// Get single package by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute(
      'SELECT * FROM packages WHERE id = ? AND is_active = true',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Fetch package error:', error);
    res.status(500).json({ success: false, message: 'Error fetching package' });
  }
});

module.exports = router;
