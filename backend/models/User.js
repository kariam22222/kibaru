const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['household', 'artisan', 'admin'],
    required: true
  },
  location: {
    type: String
  },
  profilePhoto: {
    type: String // We will store Base64 strings here
  },
  
  // Artisan specific fields (optional for households/admins)
  serviceCategory: {
    type: String
  },
  idNumber: {
    type: String
  },
  bio: {
    type: String
  },
  yearsOfExperience: {
    type: Number
  },
  hourlyRate: {
    type: Number
  },
  dailyRate: {
    type: Number
  },
  pastWorkImages: [{
    type: String // Base64 strings
  }],
  
  // Approval System
  isApproved: {
    type: Boolean,
    default: function() {
      // Admins and Households are auto-approved. Artisans need manual approval by a Super User.
      return this.role !== 'artisan';
    }
  },

  // Rating System
  rating: {
    type: Number,
    default: 0
  },
  reviews: {
    type: Number,
    default: 0
  },

  // Artisan Stats (calculated from jobs)
  jobsCompleted: {
    type: Number,
    default: 0
  },
  responseTime: {
    type: Number, // in minutes
    default: 15
  },
  completionRate: {
    type: Number, // percentage 0-100
    default: 98
  },
  availableForWork: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
