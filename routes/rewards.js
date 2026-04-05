const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// GET /api/rewards
router.get('/', authMiddleware, async (req, res) => {
  try {
    if (global.USE_MOCK) {
      const user = global.mockData.users.find(u => u.id === req.user.id) || global.mockData.users[0];
      return res.json({ rewards: global.mockData.rewards, userCredits: user.ecoCredits });
    }
    const Reward = require('../models/Reward');
    const User = require('../models/User');
    const rewards = await Reward.find({ available: true });
    const user = await User.findById(req.user.id);
    res.json({ rewards, userCredits: user.ecoCredits });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// POST /api/rewards/redeem/:id
router.post('/redeem/:id', authMiddleware, async (req, res) => {
  try {
    const rewardId = req.params.id;
    if (global.USE_MOCK) {
      const reward = global.mockData.rewards.find(r => r.id === rewardId);
      const user = global.mockData.users.find(u => u.id === req.user.id) || global.mockData.users[0];
      if (!reward) return res.status(404).json({ msg: 'Reward not found' });
      if (user.ecoCredits < reward.cost) return res.status(400).json({ msg: 'Insufficient eco-credits' });
      user.ecoCredits -= reward.cost;
      return res.json({ success: true, message: `🎉 Successfully redeemed: ${reward.title}!`, newCredits: user.ecoCredits });
    }
    const Reward = require('../models/Reward');
    const User = require('../models/User');
    const reward = await Reward.findById(rewardId);
    if (!reward) return res.status(404).json({ msg: 'Reward not found' });
    const user = await User.findById(req.user.id);
    if (user.ecoCredits < reward.cost) return res.status(400).json({ msg: 'Insufficient eco-credits' });
    user.ecoCredits -= reward.cost;
    await user.save();
    res.json({ success: true, message: `🎉 Successfully redeemed: ${reward.title}!`, newCredits: user.ecoCredits });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
