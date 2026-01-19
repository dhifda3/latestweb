const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all testimonials
router.get('/', async (req, res) => {
  try {
    const { featured } = req.query;
    let query = 'SELECT * FROM testimonials';
    const params = [];

    if (featured === 'true') {
      query += ' WHERE is_featured = true';
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Fetch testimonials error:', error);
    res.status(500).json({ success: false, message: 'Error fetching testimonials' });
  }
});

module.exports = router;
