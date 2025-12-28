const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { pgPool } = require('../config/database');

// SQL keywords that should not be allowed for security
const FORBIDDEN_KEYWORDS = [
  'DROP', 'DELETE', 'TRUNCATE', 'ALTER', 'CREATE', 'INSERT', 'UPDATE',
  'GRANT', 'REVOKE', 'EXEC', 'EXECUTE', 'CALL'
];

// Validate and sanitize SQL query
const validateQuery = (query) => {
  const upperQuery = query.toUpperCase().trim();
  
  // Check for forbidden keywords
  for (const keyword of FORBIDDEN_KEYWORDS) {
    if (upperQuery.includes(keyword)) {
      throw new Error(`Query contains forbidden keyword: ${keyword}`);
    }
  }
  
  // Only allow SELECT statements
  if (!upperQuery.startsWith('SELECT')) {
    throw new Error('Only SELECT queries are allowed');
  }
  
  return query.trim();
};

// Execute SQL query
router.post('/execute', 
  [
    body('query').notEmpty().withMessage('Query is required'),
    body('assignmentId').optional(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { query, assignmentId } = req.body;
      
      // Validate and sanitize query
      const sanitizedQuery = validateQuery(query);
      
      // Execute query
      const client = await pgPool.connect();
      try {
        const result = await client.query(sanitizedQuery);
        
        res.json({
          success: true,
          columns: result.fields.map(field => field.name),
          rows: result.rows,
          rowCount: result.rowCount,
        });
      } catch (dbError) {
        res.status(400).json({
          success: false,
          error: dbError.message,
        });
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Query execution error:', error);
      res.status(400).json({
        success: false,
        error: error.message || 'Failed to execute query',
      });
    }
  }
);

module.exports = router;

