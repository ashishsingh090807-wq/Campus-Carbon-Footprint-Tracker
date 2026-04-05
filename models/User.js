const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  department: { type: String, default: 'General' },
  dorm: { type: String, default: 'Hostel A' },
  ecoCredits: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  totalCO2Saved: { type: Number, default: 0 },
  weeklyBudget: { type: Number, default: 50 },
  weeklyUsage: { type: Number, default: 0 },
  carbonFootprint: { type: Number, default: 0 },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  badges: [{ type: String }],
  avatar: { type: String, default: 'tree-1' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
