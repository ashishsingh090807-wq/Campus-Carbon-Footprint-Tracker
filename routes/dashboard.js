const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// GET /api/dashboard
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    if (global.USE_MOCK) {
      const user = global.mockData.users.find(u => u.id === userId) || global.mockData.users[0];
      const activities = global.mockData.activities.filter(a => a.userId === userId || a.userId === '1').slice(0, 8);

      return res.json({
        user,
        stats: {
          carbonFootprint: user.carbonFootprint,
          weeklyBudget: user.weeklyBudget,
          weeklyUsage: user.weeklyUsage,
          ecoCredits: user.ecoCredits,
          streak: user.streak,
          totalCO2Saved: user.totalCO2Saved,
          budgetPercent: Math.round((user.weeklyUsage / user.weeklyBudget) * 100)
        },
        activities,
        weeklyChart: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          electricity: [8.2, 7.5, 9.1, 6.8, 7.9, 4.2, 3.1],
          transport: [3.4, 4.2, 3.8, 4.5, 3.2, 1.8, 1.4],
          food: [2.1, 2.8, 2.4, 2.9, 2.3, 1.9, 1.6],
          waste: [0.9, 1.1, 0.8, 1.2, 1.0, 0.6, 0.4]
        },
        pieChart: {
          labels: ['Electricity', 'Transport', 'Food', 'Waste'],
          data: [45, 28, 18, 9],
          colors: ['#2ECC71', '#F1C40F', '#3B82F6', '#EF4444']
        },
        challenges: global.mockData.challenges.filter(c => c.active).slice(0, 3),
        notification: {
          type: 'warning',
          message: '⚡ Campus energy usage is high! Turn off devices to earn double credits!',
          active: true
        }
      });
    }

    // MongoDB path
    const User = require('../models/User');
    const Activity = require('../models/Activity');
    const Challenge = require('../models/Challenge');

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const activities = await Activity.find({ userId }).sort({ timestamp: -1 }).limit(8);

    res.json({ user, stats: { carbonFootprint: user.carbonFootprint, weeklyBudget: user.weeklyBudget, weeklyUsage: user.weeklyUsage, ecoCredits: user.ecoCredits, streak: user.streak, totalCO2Saved: user.totalCO2Saved, budgetPercent: Math.round((user.weeklyUsage / user.weeklyBudget) * 100) }, activities });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// POST /api/dashboard/activity — log a new activity
router.post('/activity', authMiddleware, async (req, res) => {
  try {
    const { type, subType, description, value, co2, points } = req.body;
    if (global.USE_MOCK) {
      const activity = { id: Date.now().toString(), userId: req.user.id, type, subType, description, value, co2, points, timestamp: new Date() };
      global.mockData.activities.unshift(activity);
      const user = global.mockData.users.find(u => u.id === req.user.id);
      if (user) { user.ecoCredits += points || 0; user.weeklyUsage += Math.max(0, co2 || 0); }
      return res.json({ success: true, activity });
    }
    const Activity = require('../models/Activity');
    const User = require('../models/User');
    const activity = new Activity({ userId: req.user.id, type, subType, description, value, co2, points });
    await activity.save();
    await User.findByIdAndUpdate(req.user.id, { $inc: { ecoCredits: points || 0, weeklyUsage: Math.max(0, co2 || 0) } });
    res.json({ success: true, activity });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
