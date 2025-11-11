const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get user profile
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Update user profile
router.put('/', auth, async (req, res) => {
  try {
    const { age, weight, height, dietaryPreferences, dailyCalorieGoal, dailyProteinGoal, dailyCarbsGoal, dailyFatsGoal } = req.body;
    
    const userFields = {};
    if (age) userFields.age = age;
    if (weight) userFields.weight = weight;
    if (height) userFields.height = height;
    if (dietaryPreferences) userFields.dietaryPreferences = dietaryPreferences;
    if (dailyCalorieGoal) userFields.dailyCalorieGoal = dailyCalorieGoal;
    if (dailyProteinGoal) userFields.dailyProteinGoal = dailyProteinGoal;
    if (dailyCarbsGoal) userFields.dailyCarbsGoal = dailyCarbsGoal;
    if (dailyFatsGoal) userFields.dailyFatsGoal = dailyFatsGoal;

    let user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: userFields },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
