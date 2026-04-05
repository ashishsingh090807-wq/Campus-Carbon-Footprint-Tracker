const bcrypt = require('bcryptjs');

const departments = ['CSE', 'ECE', 'Mechanical', 'Civil', 'MBA', 'Physics', 'Chemistry'];
const dorms = ['Hostel A', 'Hostel B', 'Hostel C', 'Hostel D', 'Faculty Block'];
const badgeOptions = ['Zero-Waste Warrior', 'Green Commuter', 'Energy Saver', 'Plant Power', 'Recycling Champion'];

const mockUsers = [
  { id: '1', name: 'Ashish Kumar', email: 'ashish@campus.edu', department: 'CSE', dorm: 'Hostel A', ecoCredits: 480, streak: 12, totalCO2Saved: 145, weeklyBudget: 50, weeklyUsage: 32, carbonFootprint: 8.4, role: 'student', badges: ['Green Commuter', 'Energy Saver'], avatar: 'tree-4' },
  { id: '2', name: 'Priya Sharma', email: 'priya@campus.edu', department: 'ECE', dorm: 'Hostel B', ecoCredits: 620, streak: 18, totalCO2Saved: 210, weeklyBudget: 50, weeklyUsage: 18, carbonFootprint: 5.2, role: 'student', badges: ['Zero-Waste Warrior', 'Green Commuter', 'Energy Saver'], avatar: 'tree-5' },
  { id: '3', name: 'Rahul Verma', email: 'rahul@campus.edu', department: 'Mechanical', dorm: 'Hostel A', ecoCredits: 340, streak: 7, totalCO2Saved: 98, weeklyBudget: 50, weeklyUsage: 41, carbonFootprint: 12.1, role: 'student', badges: ['Plant Power'], avatar: 'tree-3' },
  { id: '4', name: 'Sneha Patel', email: 'sneha@campus.edu', department: 'Civil', dorm: 'Hostel C', ecoCredits: 290, streak: 5, totalCO2Saved: 76, weeklyBudget: 50, weeklyUsage: 38, carbonFootprint: 14.6, role: 'student', badges: ['Recycling Champion'], avatar: 'tree-2' },
  { id: '5', name: 'Arjun Singh', email: 'arjun@campus.edu', department: 'CSE', dorm: 'Hostel B', ecoCredits: 710, streak: 24, totalCO2Saved: 280, weeklyBudget: 50, weeklyUsage: 12, carbonFootprint: 3.8, role: 'student', badges: ['Zero-Waste Warrior', 'Green Commuter', 'Energy Saver', 'Plant Power'], avatar: 'tree-5' },
  { id: '6', name: 'Kavya Nair', email: 'kavya@campus.edu', department: 'MBA', dorm: 'Hostel D', ecoCredits: 420, streak: 9, totalCO2Saved: 130, weeklyBudget: 50, weeklyUsage: 27, carbonFootprint: 9.8, role: 'student', badges: ['Green Commuter'], avatar: 'tree-3' },
  { id: '7', name: 'Dev Malhotra', email: 'dev@campus.edu', department: 'Physics', dorm: 'Hostel C', ecoCredits: 195, streak: 3, totalCO2Saved: 54, weeklyBudget: 50, weeklyUsage: 46, carbonFootprint: 18.2, role: 'student', badges: [], avatar: 'tree-1' },
  { id: '8', name: 'Riya Joshi', email: 'riya@campus.edu', department: 'Chemistry', dorm: 'Hostel A', ecoCredits: 560, streak: 15, totalCO2Saved: 190, weeklyBudget: 50, weeklyUsage: 21, carbonFootprint: 6.7, role: 'student', badges: ['Zero-Waste Warrior', 'Energy Saver'], avatar: 'tree-4' },
  { id: '9', name: 'Vikram Rao', email: 'vikram@campus.edu', department: 'ECE', dorm: 'Hostel D', ecoCredits: 380, streak: 8, totalCO2Saved: 110, weeklyBudget: 50, weeklyUsage: 35, carbonFootprint: 11.3, role: 'student', badges: ['Plant Power', 'Recycling Champion'], avatar: 'tree-3' },
  { id: '10', name: 'Ananya Das', email: 'ananya@campus.edu', department: 'CSE', dorm: 'Hostel B', ecoCredits: 650, streak: 20, totalCO2Saved: 225, weeklyBudget: 50, weeklyUsage: 15, carbonFootprint: 4.5, role: 'student', badges: ['Zero-Waste Warrior', 'Green Commuter', 'Energy Saver'], avatar: 'tree-5' },
  { id: 'admin1', name: 'Dr. Mehra', email: 'admin@campus.edu', department: 'Administration', dorm: 'Faculty Block', ecoCredits: 0, streak: 0, totalCO2Saved: 0, weeklyBudget: 100, weeklyUsage: 0, carbonFootprint: 0, role: 'admin', badges: [], avatar: 'tree-5' }
];

const mockActivities = [
  { userId: '1', type: 'transport', subType: 'walking', description: 'Walked 2km to campus', co2: -0.4, points: 10, timestamp: new Date(Date.now() - 3600000) },
  { userId: '1', type: 'transport', subType: 'bus', description: 'Took campus bus', co2: 0.8, points: 5, timestamp: new Date(Date.now() - 7200000) },
  { userId: '1', type: 'food', subType: 'plant-based', description: 'Ate plant-based meal at mess', co2: -1.2, points: 15, timestamp: new Date(Date.now() - 86400000) },
  { userId: '1', type: 'waste', subType: 'recycled', description: 'Recycled paper and plastic', co2: -0.3, points: 8, timestamp: new Date(Date.now() - 172800000) },
  { userId: '1', type: 'electricity', subType: 'saved', description: 'Turned off AC for 4 hours', co2: -0.9, points: 20, timestamp: new Date(Date.now() - 259200000) },
  { userId: '2', type: 'transport', subType: 'walking', description: 'Walked 3km', co2: -0.6, points: 15, timestamp: new Date(Date.now() - 3600000) },
  { userId: '2', type: 'waste', subType: 'recycled', description: 'Recycled electronics', co2: -0.5, points: 12, timestamp: new Date(Date.now() - 86400000) },
];

const mockRewards = [
  { id: 'r1', title: 'Free Coffee', description: 'Redeem at campus café', cost: 100, icon: '☕', category: 'discount', available: true },
  { id: 'r2', title: 'Bookstore Discount', description: '10% off at campus bookstore', cost: 200, icon: '📚', category: 'discount', available: true },
  { id: 'r3', title: 'Priority Library Seat', description: '1-week priority seating', cost: 150, icon: '📖', category: 'benefit', available: true },
  { id: 'r4', title: 'Zero-Waste Warrior Badge', description: 'Exclusive digital badge', cost: 300, icon: '♻️', category: 'badge', available: true },
  { id: 'r5', title: 'Green Commuter Badge', description: 'Exclusive digital badge', cost: 250, icon: '🚌', category: 'badge', available: true },
  { id: 'r6', title: 'Campus Tote Bag', description: 'Eco-friendly tote bag', cost: 350, icon: '👜', category: 'discount', available: true },
  { id: 'r7', title: 'Free Lunch Coupon', description: '1 free meal at campus mess', cost: 400, icon: '🍱', category: 'discount', available: true },
  { id: 'r8', title: 'Gym Day Pass', description: '1-day campus gym access', cost: 180, icon: '💪', category: 'benefit', available: true },
];

const mockChallenges = [
  { id: 'c1', title: 'Zero-Waste Week', description: 'Recycle all your waste for 7 days', type: 'weekly', points: 100, icon: '♻️', active: true },
  { id: 'c2', title: 'Walk to Campus', description: 'Walk or cycle instead of driving for 5 days', type: 'weekly', points: 75, icon: '🚶', active: true },
  { id: 'c3', title: 'Plant-Based Monday', description: 'Eat only plant-based meals today', type: 'daily', points: 30, icon: '🥗', active: true },
  { id: 'c4', title: 'Lights Out Challenge', description: 'Turn off all lights when leaving rooms', type: 'daily', points: 20, icon: '💡', active: true },
  { id: 'c5', title: 'Double Credits Weekend', description: 'Earn double eco-credits this weekend!', type: 'special', points: 50, icon: '⚡', active: true },
];

const mockLeaderboard = {
  dorm: [
    { name: 'Hostel B', score: 2480, members: 45, co2Saved: 890 },
    { name: 'Hostel A', score: 2210, members: 42, co2Saved: 780 },
    { name: 'Hostel C', score: 1890, members: 38, co2Saved: 640 },
    { name: 'Hostel D', score: 1540, members: 30, co2Saved: 510 },
    { name: 'Faculty Block', score: 980, members: 15, co2Saved: 280 },
  ],
  department: [
    { name: 'CSE', score: 3100, members: 60, co2Saved: 1050 },
    { name: 'ECE', score: 2700, members: 55, co2Saved: 920 },
    { name: 'Physics', score: 1900, members: 35, co2Saved: 620 },
    { name: 'MBA', score: 1650, members: 40, co2Saved: 540 },
    { name: 'Civil', score: 1400, members: 45, co2Saved: 460 },
    { name: 'Mechanical', score: 1200, members: 50, co2Saved: 380 },
  ]
};

const mockInsights = {
  totalCampusCO2: 48200,
  monthlyReduction: 12.4,
  mostEfficientDorm: 'Hostel B',
  hotspots: [
    { location: 'Engineering Block', type: 'electricity', level: 'high', value: '8,400 kWh', alert: 'High energy usage detected!' },
    { location: 'Main Cafeteria', type: 'waste', level: 'medium', value: '320 kg waste', alert: 'Waste overflow — sort bins overflowing' },
    { location: 'Parking Lot A', type: 'transport', level: 'high', value: '180 vehicles/day', alert: 'High vehicle usage — promote carpooling' },
    { location: 'Hostel D', type: 'electricity', level: 'low', value: '2,100 kWh', alert: 'Slightly above average' },
  ],
  weeklyData: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    electricity: [4200, 3800, 4500, 3900, 4100, 2800, 2200],
    transport: [1800, 2100, 1950, 2200, 1700, 900, 700],
    waste: [480, 520, 490, 510, 530, 350, 280],
  }
};

function getMockData() {
  return { users: mockUsers, activities: mockActivities, rewards: mockRewards, challenges: mockChallenges, leaderboard: mockLeaderboard, insights: mockInsights };
}

async function seed() {
  try {
    const User = require('../models/User');
    const Activity = require('../models/Activity');
    const Reward = require('../models/Reward');
    const Challenge = require('../models/Challenge');

    await User.deleteMany({});
    await Activity.deleteMany({});
    await Reward.deleteMany({});
    await Challenge.deleteMany({});

    const hashedPass = await bcrypt.hash('password123', 10);
    const usersToInsert = mockUsers.map(u => ({ ...u, password: hashedPass }));
    await User.insertMany(usersToInsert);

    await Reward.insertMany(mockRewards.map(({ id, ...r }) => r));
    await Challenge.insertMany(mockChallenges.map(({ id, ...c }) => c));

    console.log('✅ Seed data inserted successfully!');
  } catch (err) {
    console.error('Seed error:', err.message);
  }
}

module.exports = { getMockData, seed };
