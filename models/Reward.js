const mongoose = require('mongoose');

const RewardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  cost: { type: Number, required: true },
  icon: { type: String, default: '🎁' },
  category: { type: String, enum: ['discount', 'badge', 'benefit'], default: 'discount' },
  available: { type: Boolean, default: true },
  stock: { type: Number, default: 100 }
});

module.exports = mongoose.model('Reward', RewardSchema);
