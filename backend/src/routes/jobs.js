const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Job = require('../models/Job');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Validation middleware
const validateJob = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').isIn(['Development', 'Design', 'Writing', 'Marketing', 'Other'])
    .withMessage('Invalid category'),
  body('budget').isNumeric().withMessage('Budget must be a number'),
  body('duration').isIn(['Less than 1 week', '1-2 weeks', '2-4 weeks', '1-3 months', '3-6 months', 'More than 6 months'])
    .withMessage('Invalid duration'),
  body('experienceLevel').isIn(['Entry Level', 'Intermediate', 'Expert'])
    .withMessage('Invalid experience level'),
  body('skills').isArray().withMessage('Skills must be an array')
];

const validateProposal = [
  body('coverLetter').trim().notEmpty().withMessage('Cover letter is required'),
  body('bidAmount').isNumeric().withMessage('Bid amount must be a number'),
  body('estimatedDuration').trim().notEmpty().withMessage('Estimated duration is required')
];

// Create a new job
router.post('/', auth, validateJob, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const job = new Job({
      ...req.body,
      client: req.user.id
    });

    await job.save();
    await job.getJobDetails();

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating job',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get all jobs with filters
router.get('/', async (req, res) => {
  try {
    const {
      category,
      minBudget,
      maxBudget,
      experienceLevel,
      search,
      page = 1,
      limit = 10
    } = req.query;

    const query = { status: 'open' };

    if (category) query.category = category;
    if (minBudget) query.budget = { ...query.budget, $gte: Number(minBudget) };
    if (maxBudget) query.budget = { ...query.budget, $lte: Number(maxBudget) };
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (search) {
      query.$text = { $search: search };
    }

    const jobs = await Job.find(query)
      .populate('client', 'name avatar rating')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Job.countDocuments(query);

    res.json({
      success: true,
      jobs,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page)
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    await job.getJobDetails();

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching job',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Submit proposal for a job
router.post('/:id/proposals', auth, validateProposal, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if job is open
    if (job.status !== 'open') {
      return res.status(400).json({
        success: false,
        message: 'This job is no longer accepting proposals'
      });
    }

    // Check if user has already submitted a proposal
    const existingProposal = job.proposals.find(
      p => p.freelancer.toString() === req.user.id
    );
    if (existingProposal) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a proposal for this job'
      });
    }

    // Add proposal
    job.proposals.push({
      freelancer: req.user.id,
      coverLetter: req.body.coverLetter,
      bidAmount: req.body.bidAmount,
      estimatedDuration: req.body.estimatedDuration
    });

    await job.save();
    await job.getJobDetails();

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Submit proposal error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting proposal',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Accept proposal
router.post('/:id/proposals/:proposalId/accept', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user is the job owner
    if (job.client.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to accept proposals'
      });
    }

    const proposal = job.proposals.id(req.params.proposalId);
    if (!proposal) {
      return res.status(404).json({
        success: false,
        message: 'Proposal not found'
      });
    }

    // Update job and proposal status
    job.status = 'in-progress';
    job.freelancer = proposal.freelancer;
    proposal.status = 'accepted';

    // Reject other proposals
    job.proposals.forEach(p => {
      if (p._id.toString() !== req.params.proposalId) {
        p.status = 'rejected';
      }
    });

    await job.save();
    await job.getJobDetails();

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Accept proposal error:', error);
    res.status(500).json({
      success: false,
      message: 'Error accepting proposal',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router; 