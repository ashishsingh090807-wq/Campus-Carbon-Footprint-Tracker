const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// GET /api/leaderboard?filter=dorm|department
router.get('/', authMiddleware, async (req, res) => {
  try {
    const filter = req.query.filter || 'dorm';

    if (global.USE_MOCK) {
      const data = global.mockData.leaderboard[filter] || global.mockData.leaderboard.dorm;
      const users = global.mockData.users
        .filter(u => u.role === 'student')
        .sort((a, b) => b.ecoCredits - a.ecoCredits)
        .map((u, i) => ({ rank: i + 1, name: u.name, department: u.department, dorm: u.dorm, ecoCredits: u.ecoCredits, co2Saved: u.totalCO2Saved, streak: u.streak, badges: u.badges, avatar: u.avatar }));
      return res.json({ groups: data, individuals: users, filter });
    }

    const User = require('../models/User');
    const users = await User.find({ role: 'student' }).sort({ ecoCredits: -1 }).limit(20);
    res.json({ individuals: users.map((u, i) => ({ rank: i + 1, name: u.name, department: u.department, dorm: u.dorm, ecoCredits: u.ecoCredits, co2Saved: u.totalCO2Saved, streak: u.streak, badges: u.badges })) });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
