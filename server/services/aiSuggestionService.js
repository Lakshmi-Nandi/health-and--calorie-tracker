const FoodLog = require('../models/FoodLog');
const User = require('../models/User');

// Rule-based AI suggestion logic
const getAISuggestions = async (userId, date) => {
  try {
    // Get user profile for personalized goals
    const user = await User.findById(userId);
    const calorieGoal = user?.dailyCalorieGoal || 2000;
    const proteinGoal = user?.dailyProteinGoal || 50;
    const carbGoal = user?.dailyCarbsGoal || 250;
    const fatGoal = user?.dailyFatsGoal || 55;

    // Find all food logs for the date
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const logs = await FoodLog.find({
      userId,
      date: { $gte: startDate, $lte: endDate }
    });

    // Aggregate totals
    let totals = { calories: 0, protein: 0, carbs: 0, fats: 0, count: logs.length };
    logs.forEach(log => {
      totals.calories += log.calories || 0;
      totals.protein += log.protein || 0;
      totals.carbs += log.carbs || 0;
      totals.fats += log.fats || 0;
    });

    // Rule-based suggestions
    const suggestions = [];

    // Calories
    if (totals.calories < calorieGoal * 0.8) {
      suggestions.push("You're consuming fewer calories than your goal. Consider a larger portion or healthy snacks if you feel low on energy.");
    } else if (totals.calories > calorieGoal * 1.15) {
      suggestions.push("High calorie intake today – consider a light dinner or add physical activity to balance.");
    }

    // Protein
    if (totals.protein < proteinGoal * 0.8) {
      suggestions.push("Low protein today. Consider adding eggs, paneer, dal, or chicken to meet your protein goal!");
    } else if (totals.protein > proteinGoal * 1.5) {
      suggestions.push("High protein intake! Great job if you're strength training, otherwise balance out with veggies and carbs.");
    }

    // Carbs
    if (totals.carbs > carbGoal * 1.2) {
      suggestions.push("Carbohydrates seem high. Add more vegetables and protein instead of extra rice or bread.");
    }

    // Fats
    if (totals.fats > fatGoal * 1.2) {
      suggestions.push("Fat intake is high. Try to minimize fried foods, but healthy fats like nuts and seeds are fine.");
    } else if (totals.fats < fatGoal * 0.5) {
      suggestions.push("Very low fat intake detected. Add sources of healthy fats – nuts, seeds, olive oil – for brain health.");
    }

    // Variety
    if (totals.count < 2) {
      suggestions.push("Log more meals for complete tracking. Try to have at least 3 meals in a day.");
    }

    // Hydration
    suggestions.push("Stay hydrated – drink at least 6–8 glasses of water daily.");

    return suggestions;
  } catch (error) {
    return ["Unable to generate suggestions"];
  }
};

module.exports = { getAISuggestions };
