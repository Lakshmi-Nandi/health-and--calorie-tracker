const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const FoodLog = require('../models/FoodLog');

// Get weekly calorie data (last 7 days)
router.get('/calories', auth, async (req, res) => {
  try {
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);

    const logs = await FoodLog.find({
      userId: req.user.id,
      date: { $gte: sevenDaysAgo, $lte: today }
    });

    // Group by date
    const dailyData = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      dailyData[dateString] = 0;
    }

    // Sum calories for each day
    logs.forEach(log => {
      const dateString = log.date.toISOString().split('T')[0];
      if (dailyData[dateString] !== undefined) {
        dailyData[dateString] += log.calories || 0;
      }
    });

    // Convert to array format for chart
    const chartData = Object.entries(dailyData).map(([date, calories]) => ({
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      calories: calories,
      fullDate: date
    }));

    res.json(chartData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get weekly macro data
router.get('/macros', auth, async (req, res) => {
  try {
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);

    const logs = await FoodLog.find({
      userId: req.user.id,
      date: { $gte: sevenDaysAgo, $lte: today }
    });

    // Group by date
    const dailyData = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      dailyData[dateString] = { protein: 0, carbs: 0, fats: 0 };
    }

    // Sum macros for each day
    logs.forEach(log => {
      const dateString = log.date.toISOString().split('T')[0];
      if (dailyData[dateString] !== undefined) {
        dailyData[dateString].protein += log.protein || 0;
        dailyData[dateString].carbs += log.carbs || 0;
        dailyData[dateString].fats += log.fats || 0;
      }
    });

    // Convert to array format
    const chartData = Object.entries(dailyData).map(([date, macros]) => ({
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      ...macros,
      fullDate: date
    }));

    res.json(chartData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
