const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Development', 'Design', 'Writing', 'Marketing', 'Other']
  },
  budget: {
    type: Number,
    required: true,
    min: 0
  },
  duration: {
    type: String,
    required: true,
    enum: ['Less than 1 week', '1-2 weeks', '2-4 weeks', '1-3 months', '3-6 months', 'More than 6 months']
  },
  experienceLevel: {
    type: String,
    required: true,
    enum: ['Entry Level', 'Intermediate', 'Expert']
  },
  skills: [{
    type: String,
    required: true
  }],
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  freelancer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'completed', 'cancelled'],
    default: 'open'
  },
  proposals: [{
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    coverLetter: String,
    bidAmount: Number,
    estimatedDuration: String,
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  attachments: [{
    name: String,
    url: String,
    type: String
  }],
  location: {
    type: String,
    default: 'Remote'
  },
  isRemote: {
    type: Boolean,
    default: true
  },
  visibility: {
    type: String,
    enum: ['public', 'private'],
    default: 'public'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for search functionality
jobSchema.index({
  title: 'text',
  description: 'text',
  skills: 'text'
});

// Method to get job details with populated fields
jobSchema.methods.getJobDetails = async function() {
  await this.populate('client', 'name avatar rating');
  await this.populate('freelancer', 'name avatar rating');
  await this.populate('proposals.freelancer', 'name avatar rating');
  return this;
};

const Job = mongoose.model('Job', jobSchema);

module.exports = Job; 