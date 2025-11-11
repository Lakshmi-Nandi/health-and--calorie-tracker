const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: Number,
  weight: Number,
  height: Number,
  dietaryPreferences: [String],
  dailyCalorieGoal: { type: Number, default: 2000 },
  dailyProteinGoal: Number,
  dailyCarbsGoal: Number,
  dailyFatsGoal: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
