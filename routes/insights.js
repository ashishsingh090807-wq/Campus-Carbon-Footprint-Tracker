const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// GET /api/insights
router.get('/', authMiddleware, async (req, res) => {
  try {
    if (global.USE_MOCK) {
      return res.json(global.mockData.insights);
    }
    // If MongoDB, return same mock insights (campus-level data)
    const seedData = require('../seed/seedData');
    res.json(seedData.getMockData().insights);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
