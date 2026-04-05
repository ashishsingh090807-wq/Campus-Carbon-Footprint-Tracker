const mongoose = require('mongoose');

const ChallengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['weekly', 'daily', 'special'] },
  points: { type: Number, default: 50 },
  icon: { type: String },
  active: { type: Boolean, default: true },
  expiresAt: { type: Date },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

module.exports = mongoose.model('Challenge', ChallengeSchema);
