const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// @route   POST /api/messages
// @desc    Send a new message
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { receiverId, content, jobId } = req.body;
    const senderId = req.user.id;

    console.log('Sending message:', { senderId, receiverId, content: content?.substring(0, 20) });

    // Validate required fields
    if (!receiverId || !content) {
      return res.status(400).json({ message: 'Receiver and content are required' });
    }

    // Check if receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: 'Receiver not found' });
    }

    // Create message
    const message = new Message({
      sender: senderId,
      receiver: receiverId,
      content: content.trim(),
      jobId: jobId || null,
      isRead: false
    });

    await message.save();
    console.log('Message saved:', message._id);

    // Populate sender and receiver info for response
    const populatedMessage = await Message.findById(message._id)
      .populate('sender', 'fullName role profilePhoto')
      .populate('receiver', 'fullName role profilePhoto');

    res.status(201).json({
      message: 'Message sent successfully',
      data: populatedMessage
    });
  } catch (err) {
    console.error('Error sending message:', err.message, err.stack);
    res.status(500).json({ message: 'Failed to send message', error: err.message });
  }
});

// @route   GET /api/messages/conversations
// @desc    Get all conversations for the logged-in user
// @access  Private
router.get('/conversations', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    // Find all unique conversations (users the current user has messaged with)
    const messages = await Message.find({
      $or: [
        { sender: userId },
        { receiver: userId }
      ]
    })
    .populate('sender', 'fullName role profilePhoto')
    .populate('receiver', 'fullName role profilePhoto')
    .sort({ createdAt: -1 });

    // Group messages by conversation partner
    const conversationsMap = new Map();

    messages.forEach(msg => {
      const otherUser = msg.sender._id.toString() === userId 
        ? msg.receiver 
        : msg.sender;
      
      const otherUserId = otherUser._id.toString();
      
      if (!conversationsMap.has(otherUserId)) {
        conversationsMap.set(otherUserId, {
          user: otherUser,
          lastMessage: msg,
          unreadCount: 0
        });
      }

      // Count unread messages where current user is receiver
      if (msg.receiver._id.toString() === userId && !msg.isRead) {
        conversationsMap.get(otherUserId).unreadCount++;
      }
    });

    const conversations = Array.from(conversationsMap.values());

    res.json({ conversations });
  } catch (err) {
    console.error('Error fetching conversations:', err);
    res.status(500).json({ message: 'Failed to fetch conversations' });
  }
});

// @route   GET /api/messages/:userId
// @desc    Get conversation between logged-in user and specific user
// @access  Private
router.get('/:userId', auth, async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const otherUserId = req.params.userId;

    // Get messages between the two users
    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: otherUserId },
        { sender: otherUserId, receiver: currentUserId }
      ]
    })
    .populate('sender', 'fullName role profilePhoto')
    .populate('receiver', 'fullName role profilePhoto')
    .sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { 
        sender: otherUserId, 
        receiver: currentUserId,
        isRead: false
      },
      { 
        isRead: true, 
        readAt: new Date() 
      }
    );

    // Get other user details
    const otherUser = await User.findById(otherUserId).select('fullName role profilePhoto serviceCategory');

    res.json({ 
      messages,
      otherUser
    });
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark a message as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Only receiver can mark as read
    if (message.receiver.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    message.isRead = true;
    message.readAt = new Date();
    await message.save();

    res.json({ message: 'Message marked as read' });
  } catch (err) {
    console.error('Error marking message as read:', err);
    res.status(500).json({ message: 'Failed to mark message as read' });
  }
});

// @route   GET /api/messages/unread/count
// @desc    Get count of unread messages for logged-in user
// @access  Private
router.get('/unread/count', auth, async (req, res) => {
  try {
    const count = await Message.countDocuments({
      receiver: req.user.id,
      isRead: false
    });

    res.json({ count });
  } catch (err) {
    console.error('Error counting unread messages:', err);
    res.status(500).json({ message: 'Failed to count unread messages' });
  }
});

module.exports = router;
