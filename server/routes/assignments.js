const express = require('express');
const router = express.Router();
const { getMongoDB } = require('../config/database');

// Get all assignments
router.get('/', async (req, res) => {
  try {
    const db = getMongoDB();
    const assignments = await db.collection('assignments').find({}).toArray();
    res.json(assignments);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
});

// Get a specific assignment by ID
router.get('/:id', async (req, res) => {
  try {
    const db = getMongoDB();
    // Try to find by string ID first (as we're using custom string IDs)
    let assignment = await db.collection('assignments').findOne({ 
      _id: req.params.id 
    });
    
    // If not found, try MongoDB ObjectId (for backwards compatibility)
    if (!assignment) {
      const { ObjectId } = require('mongodb');
      try {
        assignment = await db.collection('assignments').findOne({ 
          _id: new ObjectId(req.params.id) 
        });
      } catch (idError) {
        // Invalid ObjectId format, assignment doesn't exist
      }
    }
    
    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found' });
    }
    
    res.json(assignment);
  } catch (error) {
    console.error('Error fetching assignment:', error);
    res.status(500).json({ error: 'Failed to fetch assignment' });
  }
});

module.exports = router;

