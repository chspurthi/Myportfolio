const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const requireAdmin = require('../middleware/requireAdmin');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/contact — visitor submits the contact form (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, and message are required' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }
    if (message.length > 5000) {
      return res.status(400).json({ error: 'Message is too long' });
    }

    const saved = await Message.create({ name, email, message });
    res.status(201).json({ message: 'Message sent, thank you!', id: saved._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contact — read submitted messages (admin only, for your inbox)
router.get('/', requireAdmin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
