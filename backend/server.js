const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '16mb' })); // Increased limit to support Base64 image uploads
app.use(express.urlencoded({ extended: true, limit: '16mb' }));

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kibaru';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to Local MongoDB (kibaru database)'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
const authRoutes = require('./routes/auth');
const fundisRoutes = require('./routes/fundis');
const adminRoutes = require('./routes/admin');
const jobsRoutes = require('./routes/jobs');
const messagesRoutes = require('./routes/messages');

app.use('/api/auth', authRoutes);
app.use('/api/fundis', fundisRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/messages', messagesRoutes);

// Basic Health Check Route
app.get('/', (req, res) => {
  res.send('Kibaru API is running');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
