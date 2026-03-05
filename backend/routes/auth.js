const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'kibaru_super_secret_key_123';

// @route   POST /api/auth/register
// @desc    Register a new household, artisan, or admin
router.post('/register', async (req, res) => {
  try {
    const { 
      fullName, email, password, phoneNumber, role, location, profilePhoto,
      serviceCategory, idNumber, bio, yearsOfExperience, pastWorkImages,
      hourlyRate, dailyRate
    } = req.body;

    // Validation
    if (!fullName || !email || !password || !phoneNumber || !role) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    const newUser = new User({
      fullName, email, phoneNumber, role, location, profilePhoto,
      password: hashedPassword,
      ...(role === 'artisan' && {
        serviceCategory, idNumber, bio, yearsOfExperience, pastWorkImages, hourlyRate, dailyRate
      })
    });

    const savedUser = await newUser.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: savedUser._id,
        fullName: savedUser.fullName,
        email: savedUser.email,
        role: savedUser.role,
        isApproved: savedUser.isApproved
      }
    });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password.' });
    }

    // Check for user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // If artisan, check if approved before allowing heavy access (optional step, but good practice)
    if (user.role === 'artisan' && !user.isApproved) {
      return res.status(403).json({ 
        message: 'Your account is pending review by an admin. You will be notified once approved.',
        pendingApproval: true
      });
    }

    // Create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profilePhoto: user.profilePhoto
      }
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
router.get('/me', auth, async (req, res) => {
  try {
    // req.user is set in the auth middleware
    res.json(req.user);
  } catch (err) {
    console.error('Fetch Me Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/auth/update-profile
// @desc    Update current user profile
router.put('/update-profile', auth, async (req, res) => {
  try {
    const {
      fullName,
      phoneNumber,
      bio,
      serviceCategory,
      yearsOfExperience,
      hourlyRate,
      dailyRate,
      location,
    } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update fields if provided
    if (fullName) user.fullName = fullName;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio !== undefined) user.bio = bio;
    if (serviceCategory) user.serviceCategory = serviceCategory;
    if (yearsOfExperience !== undefined) user.yearsOfExperience = yearsOfExperience;
    if (hourlyRate !== undefined) user.hourlyRate = hourlyRate;
    if (dailyRate !== undefined) user.dailyRate = dailyRate;
    if (location) user.location = location;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        bio: user.bio,
        serviceCategory: user.serviceCategory,
        yearsOfExperience: user.yearsOfExperience,
        hourlyRate: user.hourlyRate,
        dailyRate: user.dailyRate,
        location: user.location,
        isApproved: user.isApproved,
        rating: user.rating,
        reviews: user.reviews,
      }
    });
  } catch (err) {
    console.error('Update Profile Error:', err);
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

module.exports = router;
