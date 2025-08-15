const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// List all users (for admin or testing)
router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find({}, 'name email role lastLogin');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; 