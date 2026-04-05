const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['electricity', 'transport', 'food', 'waste'], required: true },
  subType: { type: String }, // e.g., 'walking', 'bus', 'car', 'plant-based', 'recycled'
  description: { type: String },
  value: { type: Number }, // e.g., kWh, km, meals
  co2: { type: Number, default: 0 }, // CO2 in kg
  points: { type: Number, default: 0 }, // eco credits earned
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', ActivitySchema);
