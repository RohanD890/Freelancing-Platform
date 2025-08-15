const express = require('express');
const router = express.Router();
const Gig = require('../models/Gig');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Create a new gig (auth required)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category, price, image } = req.body;
    const gig = new Gig({
      title,
      description,
      category,
      price,
      image,
      seller: req.user._id
    });
    await gig.save();
    res.status(201).json(gig);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all gigs
router.get('/', async (req, res) => {
  try {
    const gigs = await Gig.find().populate('seller', 'name email');
    res.json(gigs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single gig by ID
router.get('/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate('seller', 'name email');
    if (!gig) return res.status(404).json({ error: 'Gig not found' });
    res.json(gig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; 