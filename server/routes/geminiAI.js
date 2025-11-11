const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const FoodLog = require('../models/FoodLog');
const User = require('../models/User');

// POST /api/gemini-tips
router.post('/', auth, async (req, res) => {
  try {
    // Get user info
    const user = await User.findById(req.user.id);
    
    // Get today's food logs
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const logs = await FoodLog.find({
      userId: req.user.id,
      date: { $gte: today, $lt: tomorrow }
    });

    // Calculate totals
    let totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
    logs.forEach(log => {
      totals.calories += log.calories || 0;
      totals.protein += log.protein || 0;
      totals.carbs += log.carbs || 0;
      totals.fats += log.fats || 0;
    });

    // Create summary of meals
    const mealSummary = logs.length > 0
      ? logs.map(l => `${l.foodName} (${l.mealType}): ${l.calories} cal`).join(', ')
      : "No meals logged today.";

    // Create prompt for Gemini
    const prompt = `You are a nutritionist. User Name: ${user.name}, Daily Goal: ${user.dailyCalorieGoal || 2000} cal. Today's meals: ${mealSummary}. Consumed: ${totals.calories} cal, ${totals.protein}g protein. Give 2-3 friendly tips to help them meet their nutrition goals.`;

    // Call Gemini REST API directly
    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    if (data.candidates && data.candidates[0]) {
      const aiText = data.candidates[0].content.parts[0].text;
      res.json({ response: aiText });
    } else {
      res.status(500).json({ response: "Unable to generate suggestions. Please try again." });
    }
  } catch (err) {
    console.error('Gemini API Error:', err.message);
    res.status(500).json({ 
      response: "AI suggestions are temporarily unavailable." 
    });
  }
});

module.exports = router;
