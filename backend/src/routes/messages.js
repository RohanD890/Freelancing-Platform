const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Validation middleware
const validateMessage = [
  body('content').trim().notEmpty().withMessage('Message content is required'),
  body('receiver').notEmpty().withMessage('Receiver ID is required')
];

// Send a message
router.post('/', auth, validateMessage, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content, receiver, attachments } = req.body;

    // Check if receiver exists
    const receiverUser = await User.findById(receiver);
    if (!receiverUser) {
      return res.status(404).json({
        success: false,
        message: 'Receiver not found'
      });
    }

    // Create room ID (combination of sender and receiver IDs)
    const roomId = [req.user.id, receiver].sort().join('_');

    const message = new Message({
      room: roomId,
      sender: req.user.id,
      receiver,
      content,
      attachments
    });

    await message.save();
    await message.getMessageDetails();

    // Emit socket event
    req.app.get('io').to(roomId).emit('new_message', message);

    res.status(201).json({
      success: true,
      message
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending message',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get conversation history
router.get('/conversation/:userId', auth, async (req, res) => {
  try {
    const roomId = [req.user.id, req.params.userId].sort().join('_');

    const messages = await Message.find({ room: roomId })
      .populate('sender', 'name avatar')
      .populate('receiver', 'name avatar')
      .sort({ createdAt: 1 });

    res.json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching conversation',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get all conversations for current user
router.get('/conversations', auth, async (req, res) => {
  try {
    // Find all messages where user is either sender or receiver
    const messages = await Message.find({
      $or: [
        { sender: req.user.id },
        { receiver: req.user.id }
      ]
    })
    .populate('sender', 'name avatar')
    .populate('receiver', 'name avatar')
    .sort({ createdAt: -1 });

    // Group messages by conversation
    const conversations = messages.reduce((acc, message) => {
      const otherUser = message.sender._id.toString() === req.user.id
        ? message.receiver
        : message.sender;

      if (!acc[otherUser._id]) {
        acc[otherUser._id] = {
          user: otherUser,
          lastMessage: message,
          unreadCount: 0
        };
      }

      if (
        message.receiver._id.toString() === req.user.id &&
        !message.isRead
      ) {
        acc[otherUser._id].unreadCount++;
      }

      return acc;
    }, {});

    res.json({
      success: true,
      conversations: Object.values(conversations)
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching conversations',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Mark messages as read
router.put('/read/:userId', auth, async (req, res) => {
  try {
    const roomId = [req.user.id, req.params.userId].sort().join('_');

    await Message.updateMany(
      {
        room: roomId,
        receiver: req.user.id,
        isRead: false
      },
      {
        isRead: true,
        readAt: new Date()
      }
    );

    res.json({
      success: true,
      message: 'Messages marked as read'
    });
  } catch (error) {
    console.error('Mark messages as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Error marking messages as read',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router; 