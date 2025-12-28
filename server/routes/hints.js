const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { getMongoDB } = require('../config/database');
const { getHintFromLLM } = require('../services/llmService');

// Get hint for an assignment
router.post('/',
  [
    body('assignmentId').notEmpty().withMessage('Assignment ID is required'),
    body('userQuery').optional(),
    body('errorMessage').optional(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { assignmentId, userQuery, errorMessage } = req.body;
      
      // Fetch assignment details
      const db = getMongoDB();
      const assignment = await db.collection('assignments').findOne({ 
        _id: assignmentId 
      });
      
      if (!assignment) {
        return res.status(404).json({ error: 'Assignment not found' });
      }
      
      // Get hint from LLM
      const hint = await getHintFromLLM(assignment, userQuery, errorMessage);
      
      res.json({ hint });
    } catch (error) {
      console.error('Error getting hint:', error);
      res.status(500).json({ error: 'Failed to get hint' });
    }
  }
);

module.exports = router;

