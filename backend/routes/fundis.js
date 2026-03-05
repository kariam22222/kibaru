const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   GET /api/fundis
// @desc    Get all APPROVED fundis for the household directory
// @access  Public (Guest accessible)
router.get('/', async (req, res) => {
  try {
    // Only fetch users who are 'artisan' and have been approved by an admin
    const fundis = await User.find({ role: 'artisan', isApproved: true })
      .select('-password -__v -idNumber') // exclude sensitive/internal fields
      .lean(); // Faster query read

    res.json(fundis);
  } catch (err) {
    console.error('Fetch Fundis Error:', err);
    res.status(500).json({ message: 'Server Error fetching fundis' });
  }
});

// @route   GET /api/fundis/:id
// @desc    Get single fundi profile by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const fundi = await User.findOne({ _id: req.params.id, role: 'artisan', isApproved: true })
      .select('-password -__v -idNumber')
      .lean();

    if (!fundi) {
      return res.status(404).json({ message: 'Fundi not found or not approved yet' });
    }

    res.json(fundi);
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Fundi not found' });
    }
    console.error('Fetch Fundi Error:', err);
    res.status(500).json({ message: 'Server Error fetching fundi' });
  }
});

module.exports = router;
