const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  room: {
    type: String,
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true
  },
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Create a compound index for efficient querying
messageSchema.index({ room: 1, createdAt: -1 });

// Method to get message with populated sender and receiver
messageSchema.methods.getMessageDetails = async function() {
  await this.populate('sender', 'name avatar');
  await this.populate('receiver', 'name avatar');
  return this;
};

const Message = mongoose.model('Message', messageSchema);

module.exports = Message; 