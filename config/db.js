const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/campus_carbon';
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB connected');
    // Run seed if DB is empty
    const User = require('../models/User');
    const count = await User.countDocuments();
    if (count === 0) {
      console.log('📦 Empty DB detected — running seed...');
      require('../seed/seedData').seed();
    }
  } catch (err) {
    console.warn('⚠️  MongoDB not available — using in-memory mock data');
    global.USE_MOCK = true;
    // Load mock data into memory
    const seedData = require('../seed/seedData');
    global.mockData = seedData.getMockData();
  }
};

module.exports = connectDB;
