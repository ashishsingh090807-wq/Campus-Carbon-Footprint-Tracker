const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'campus_carbon_secret_2024';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, department, dorm } = req.body;

    if (global.USE_MOCK) {
      const exists = global.mockData.users.find(u => u.email === email);
      if (exists) return res.status(400).json({ msg: 'User already exists' });
      const newUser = { id: Date.now().toString(), name, email, password, department, dorm, ecoCredits: 0, streak: 0, totalCO2Saved: 0, weeklyBudget: 50, weeklyUsage: 0, carbonFootprint: 0, role: 'student', badges: [], avatar: 'tree-1' };
      global.mockData.users.push(newUser);
      const token = jwt.sign({ id: newUser.id, name, email, role: 'student' }, SECRET, { expiresIn: '7d' });
      return res.json({ token, user: { id: newUser.id, name, email, department, dorm, ecoCredits: 0, streak: 0, totalCO2Saved: 0, weeklyBudget: 50, weeklyUsage: 0, carbonFootprint: 0, role: 'student', badges: [], avatar: 'tree-1' } });
    }

    const User = require('../models/User');
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    user = new User({ name, email, password: hashed, department, dorm });
    await user.save();

    const token = jwt.sign({ id: user._id, name, email, role: user.role }, SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name, email, department, dorm, ecoCredits: 0, streak: 0, totalCO2Saved: 0, weeklyBudget: 50, weeklyUsage: 0, carbonFootprint: 0, role: 'student', badges: [], avatar: 'tree-1' } });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (global.USE_MOCK) {
      const user = global.mockData.users.find(u => u.email === email);
      if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
      // For mock, accept 'password123' for pre-seeded users or the actual password for new users
      const isMatch = password === 'password123' || password === user.password;
      if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
      const token = jwt.sign({ id: user.id, name: user.name, email, role: user.role }, SECRET, { expiresIn: '7d' });
      return res.json({ token, user });
    }

    const User = require('../models/User');
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, name: user.name, email, role: user.role }, SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email, department: user.department, dorm: user.dorm, ecoCredits: user.ecoCredits, streak: user.streak, totalCO2Saved: user.totalCO2Saved, weeklyBudget: user.weeklyBudget, weeklyUsage: user.weeklyUsage, carbonFootprint: user.carbonFootprint, role: user.role, badges: user.badges, avatar: user.avatar } });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});

module.exports = router;
