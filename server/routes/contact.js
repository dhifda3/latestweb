const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Submit contact form
router.post('/submit', async (req, res) => {
  try {
    const { name, phone, email, request_type, message } = req.body;

    if (!name || !phone || !request_type) {
      return res.status(400).json({ 
        success: false, 
        message: 'Les champs obligatoires sont manquants' 
      });
    }

    const [result] = await db.execute(
      'INSERT INTO contact_submissions (name, phone, email, request_type, message) VALUES (?, ?, ?, ?, ?)',
      [name, phone, email || null, request_type, message || null]
    );

    res.json({
      success: true,
      message: 'Votre demande a été envoyée avec succès. Nous vous contacterons bientôt.',
      submissionId: result.insertId
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Une erreur est survenue. Veuillez réessayer plus tard.'
    });
  }
});

// Get all contact submissions (admin)
router.get('/all', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM contact_submissions ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Fetch submissions error:', error);
    res.status(500).json({ success: false, message: 'Error fetching submissions' });
  }
});

module.exports = router;
