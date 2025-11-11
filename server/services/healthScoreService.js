const FoodLog = require('../models/FoodLog');

const calculateHealthScore = async (userId, date) => {
  try {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const logs = await FoodLog.find({
      userId: userId,
      date: { $gte: startDate, $lte: endDate }
    });

    if (logs.length === 0) return 0;

    // Calculate total nutrients
    const totals = logs.reduce((acc, log) => {
      acc.calories += log.calories || 0;
      acc.protein += log.protein || 0;
      acc.carbs += log.carbs || 0;
      acc.fats += log.fats || 0;
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

    // Scoring criteria (0-100 scale)
    let score = 0;
    
    // 1. Calorie balance (40% weight)
    const calorieTarget = 2000;
    const calorieDiff = Math.abs(totals.calories - calorieTarget);
    const calorieScore = Math.max(0, 100 - (calorieDiff / calorieTarget * 100));
    score += calorieScore * 0.4;

    // 2. Protein intake (30% weight)
    const proteinTarget = 50; // grams
    const proteinScore = Math.min(100, (totals.protein / proteinTarget) * 100);
    score += proteinScore * 0.3;

    // 3. Meal variety (30% weight)
    const varietyScore = Math.min(100, (logs.length / 4) * 100);
    score += varietyScore * 0.3;

    return Math.round(score);
  } catch (error) {
    console.error('Error calculating health score:', error);
    throw error;
  }
};

module.exports = { calculateHealthScore };
