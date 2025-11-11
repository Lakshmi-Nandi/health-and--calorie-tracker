const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const FoodLog = require('../models/FoodLog');

// Add food log
router.post('/', auth, async (req, res) => {
  try {
    const { mealType, foodName, calories, protein, carbs, fats, fiber } = req.body;
    
    const newLog = new FoodLog({
      userId: req.user.id,
      mealType,
      foodName,
      calories,
      protein,
      carbs,
      fats,
      fiber
    });

    const log = await newLog.save();
    res.json(log);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get food logs by date
router.get('/:date', auth, async (req, res) => {
  try {
    const startDate = new Date(req.params.date);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(req.params.date);
    endDate.setHours(23, 59, 59, 999);

    const logs = await FoodLog.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate }
    });
    
    res.json(logs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get weekly logs
router.get('/weekly/:startDate', auth, async (req, res) => {
  try {
    const startDate = new Date(req.params.startDate);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 7);

    const logs = await FoodLog.find({
      userId: req.user.id,
      date: { $gte: startDate, $lte: endDate }
    });
    
    res.json(logs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
