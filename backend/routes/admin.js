const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

// All routes in this file require valid JWT + Admin Role
router.use(auth);
router.use(adminAuth);

// @route   GET /api/admin/pending-fundis
// @desc    Get all artisans waiting for approval
router.get('/pending-fundis', async (req, res) => {
  try {
    const pendingFundis = await User.find({ role: 'artisan', isApproved: false })
      .select('-password -__v')
      .lean();

    res.json(pendingFundis);
  } catch (err) {
    console.error('Fetch Pending Fundis Error:', err);
    res.status(500).json({ message: 'Server Error fetching pending fundis' });
  }
});

// @route   PUT /api/admin/approve-fundi/:id
// @desc    Approve a specific artisan profile
router.put('/approve-fundi/:id', async (req, res) => {
  try {
    const fundi = await User.findById(req.params.id);

    if (!fundi || fundi.role !== 'artisan') {
      return res.status(404).json({ message: 'Artisan not found' });
    }

    if (fundi.isApproved) {
      return res.status(400).json({ message: 'Artisan is already approved' });
    }

    fundi.isApproved = true;
    await fundi.save();

    res.json({ message: 'Artisan successfully approved', fundiId: fundi._id });
  } catch (err) {
    console.error('Approve Fundi Error:', err);
    res.status(500).json({ message: 'Server Error approving fundi' });
  }
});

// @route   GET /api/admin/stats
// @desc    Get top-level metrics for dashboard
router.get('/stats', async (req, res) => {
  try {
    const [totalHouseholds, totalArtisans, pendingArtisans] = await Promise.all([
      User.countDocuments({ role: 'household' }),
      User.countDocuments({ role: 'artisan', isApproved: true }),
      User.countDocuments({ role: 'artisan', isApproved: false })
    ]);

    res.json({
      totalHouseholds,
      totalArtisans,
      pendingArtisans
    });
  } catch (err) {
    console.error('Admin Stats Error:', err);
    res.status(500).json({ message: 'Server Error fetching stats' });
  }
});

module.exports = router;
