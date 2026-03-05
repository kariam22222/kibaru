const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   POST /api/jobs
// @desc    Create a new job
router.post('/', async (req, res) => {
  try {
    const { title, description, category, preferredDate, location, estimatedCost } = req.body;

    // Validate required fields
    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Please provide title, description, and category' });
    }

    // Check if user is a household
    if (req.user.role !== 'household') {
      return res.status(403).json({ message: 'Only households can create jobs' });
    }

    const newJob = new Job({
      title,
      description,
      category,
      preferredDate,
      location: location || req.user.location,
      estimatedCost,
      householdId: req.user._id,
      status: 'pending'
    });

    const savedJob = await newJob.save();
    
    // Populate household info
    await savedJob.populate('householdId', 'fullName email phoneNumber');
    
    res.status(201).json(savedJob);
  } catch (err) {
    console.error('Create Job Error:', err);
    res.status(500).json({ message: 'Server error creating job' });
  }
});

// @route   GET /api/jobs/my-jobs
// @desc    Get all jobs for the logged-in household
router.get('/my-jobs', async (req, res) => {
  try {
    const jobs = await Job.find({ householdId: req.user._id })
      .populate('artisanId', 'fullName email phoneNumber profilePhoto serviceCategory')
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs);
  } catch (err) {
    console.error('Fetch My Jobs Error:', err);
    res.status(500).json({ message: 'Server error fetching jobs' });
  }
});

// @route   GET /api/jobs/active
// @desc    Get active jobs (in progress or assigned) for household
router.get('/active', async (req, res) => {
  try {
    const jobs = await Job.find({ 
      householdId: req.user._id,
      status: { $in: ['artisan_assigned', 'in_progress'] }
    })
      .populate('artisanId', 'fullName email phoneNumber profilePhoto serviceCategory rating reviews')
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs);
  } catch (err) {
    console.error('Fetch Active Jobs Error:', err);
    res.status(500).json({ message: 'Server error fetching active jobs' });
  }
});

// @route   GET /api/jobs/completed
// @desc    Get completed jobs for household
router.get('/completed', async (req, res) => {
  try {
    const jobs = await Job.find({ 
      householdId: req.user._id,
      status: 'completed'
    })
      .populate('artisanId', 'fullName email phoneNumber profilePhoto serviceCategory rating reviews')
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs);
  } catch (err) {
    console.error('Fetch Completed Jobs Error:', err);
    res.status(500).json({ message: 'Server error fetching completed jobs' });
  }
});

// Artisan routes - MUST come before /:id route

// @route   GET /api/jobs/available
// @desc    Get all pending jobs for artisans to browse
router.get('/available', async (req, res) => {
  try {
    if (req.user.role !== 'artisan') {
      return res.status(403).json({ message: 'Only artisans can view available jobs' });
    }

    const jobs = await Job.find({ 
      status: 'pending'
    })
      .populate('householdId', 'fullName phoneNumber location')
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs);
  } catch (err) {
    console.error('Fetch Available Jobs Error:', err);
    res.status(500).json({ message: 'Server error fetching available jobs' });
  }
});

// @route   GET /api/jobs/my-assignments
// @desc    Get jobs assigned to the logged-in artisan
router.get('/my-assignments', async (req, res) => {
  try {
    if (req.user.role !== 'artisan') {
      return res.status(403).json({ message: 'Only artisans can view assignments' });
    }

    const jobs = await Job.find({ 
      artisanId: req.user._id,
      status: { $in: ['artisan_assigned', 'in_progress'] }
    })
      .populate('householdId', 'fullName phoneNumber location')
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs);
  } catch (err) {
    console.error('Fetch Assignments Error:', err);
    res.status(500).json({ message: 'Server error fetching assignments' });
  }
});

// Generic /:id route MUST come after all specific routes

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findOne({ 
      _id: req.params.id,
      householdId: req.user._id
    })
      .populate('householdId', 'fullName email phoneNumber')
      .populate('artisanId', 'fullName email phoneNumber profilePhoto serviceCategory rating reviews bio yearsOfExperience')
      .lean();

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (err) {
    console.error('Fetch Job Error:', err);
    res.status(500).json({ message: 'Server error fetching job' });
  }
});

// @route   PUT /api/jobs/:id/cancel
// @desc    Cancel a pending job
router.put('/:id/cancel', async (req, res) => {
  try {
    const job = await Job.findOne({ 
      _id: req.params.id,
      householdId: req.user._id,
      status: { $in: ['pending', 'artisan_assigned'] }
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found or cannot be cancelled' });
    }

    job.status = 'cancelled';
    await job.save();

    res.json({ message: 'Job cancelled successfully', job });
  } catch (err) {
    console.error('Cancel Job Error:', err);
    res.status(500).json({ message: 'Server error cancelling job' });
  }
});

// @route   PUT /api/jobs/:id/complete
// @desc    Mark a job as completed and add rating/review
router.put('/:id/complete', async (req, res) => {
  try {
    const { rating, review } = req.body;
    
    const job = await Job.findOne({ 
      _id: req.params.id,
      householdId: req.user._id,
      status: 'in_progress'
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found or cannot be completed' });
    }

    job.status = 'completed';
    if (rating) job.userRating = rating;
    if (review) job.userReview = review;
    
    await job.save();

    // Update artisan rating if job has an artisan
    if (job.artisanId && rating) {
      const artisanJobs = await Job.find({ 
        artisanId: job.artisanId, 
        status: 'completed',
        userRating: { $exists: true }
      });
      
      const totalRating = artisanJobs.reduce((sum, j) => sum + (j.userRating || 0), 0);
      const avgRating = artisanJobs.length > 0 ? totalRating / artisanJobs.length : 0;
      
      await User.findByIdAndUpdate(job.artisanId, {
        rating: Math.round(avgRating * 10) / 10,
        reviews: artisanJobs.length
      });
    }

    res.json({ message: 'Job completed successfully', job });
  } catch (err) {
    console.error('Complete Job Error:', err);
    res.status(500).json({ message: 'Server error completing job' });
  }
});

// @route   PUT /api/jobs/:id/pay
// @desc    Mark job as paid (M-Pesa integration placeholder)
router.put('/:id/pay', async (req, res) => {
  try {
    const { amount } = req.body;
    
    const job = await Job.findOne({ 
      _id: req.params.id,
      householdId: req.user._id,
      status: { $in: ['completed', 'in_progress'] }
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found or cannot be paid' });
    }

    job.isPaid = true;
    job.paymentAmount = amount || job.estimatedCost;
    job.paymentDate = new Date();
    
    await job.save();

    res.json({ message: 'Payment recorded successfully', job });
  } catch (err) {
    console.error('Pay Job Error:', err);
    res.status(500).json({ message: 'Server error processing payment' });
  }
});

// @route   PUT /api/jobs/:id/accept
// @desc    Artisan accepts a job
router.put('/:id/accept', async (req, res) => {
  try {
    if (req.user.role !== 'artisan') {
      return res.status(403).json({ message: 'Only artisans can accept jobs' });
    }

    const job = await Job.findOne({ 
      _id: req.params.id,
      status: 'pending'
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found or already assigned' });
    }

    job.status = 'artisan_assigned';
    job.artisanId = req.user._id;
    await job.save();

    res.json({ message: 'Job accepted successfully', job });
  } catch (err) {
    console.error('Accept Job Error:', err);
    res.status(500).json({ message: 'Server error accepting job' });
  }
});

// @route   PUT /api/jobs/:id/start
// @desc    Artisan starts working on a job
router.put('/:id/start', async (req, res) => {
  try {
    const job = await Job.findOne({ 
      _id: req.params.id,
      artisanId: req.user._id,
      status: 'artisan_assigned'
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found or cannot be started' });
    }

    job.status = 'in_progress';
    await job.save();

    res.json({ message: 'Job started successfully', job });
  } catch (err) {
    console.error('Start Job Error:', err);
    res.status(500).json({ message: 'Server error starting job' });
  }
});

module.exports = router;
