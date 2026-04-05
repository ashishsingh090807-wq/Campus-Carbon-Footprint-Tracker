const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin access required' });
  next();
}

// GET /api/admin/analytics
router.get('/analytics', authMiddleware, adminOnly, async (req, res) => {
  try {
    if (global.USE_MOCK) {
      const users = global.mockData.users.filter(u => u.role === 'student');
      return res.json({
        totalUsers: users.length,
        totalCO2Saved: users.reduce((s, u) => s + u.totalCO2Saved, 0),
        totalCreditsIssued: users.reduce((s, u) => s + u.ecoCredits, 0),
        topPerformers: users.sort((a, b) => b.ecoCredits - a.ecoCredits).slice(0, 5),
        challenges: global.mockData.challenges,
        rewards: global.mockData.rewards,
        campusCO2: global.mockData.insights.totalCampusCO2,
        monthlyReduction: global.mockData.insights.monthlyReduction
      });
    }

    const User = require('../models/User');
    const users = await User.find({ role: 'student' });
    const totalCO2 = users.reduce((s, u) => s + u.totalCO2Saved, 0);
    const totalCredits = users.reduce((s, u) => s + u.ecoCredits, 0);
    const topPerformers = await User.find({ role: 'student' }).sort({ ecoCredits: -1 }).limit(5);
    res.json({ totalUsers: users.length, totalCO2Saved: totalCO2, totalCreditsIssued: totalCredits, topPerformers });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// GET /api/admin/users
router.get('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    if (global.USE_MOCK) {
      return res.json({ users: global.mockData.users });
    }
    const User = require('../models/User');
    const users = await User.find({}).select('-password');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// POST /api/admin/challenge — create challenge
router.post('/challenge', authMiddleware, adminOnly, async (req, res) => {
  try {
    if (global.USE_MOCK) {
      const challenge = { id: Date.now().toString(), ...req.body, active: true };
      global.mockData.challenges.push(challenge);
      return res.json({ success: true, challenge });
    }
    const Challenge = require('../models/Challenge');
    const challenge = new Challenge(req.body);
    await challenge.save();
    res.json({ success: true, challenge });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
