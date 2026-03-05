const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'artisan_assigned', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  householdId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  artisanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  estimatedCost: {
    type: Number
  },
  preferredDate: {
    type: Date
  },
  location: {
    type: String
  },
  isPaid: {
    type: Boolean,
    default: false
  },
  userRating: {
    type: Number
  },
  userReview: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
