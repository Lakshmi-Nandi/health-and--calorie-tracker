const mongoose = require('mongoose');

const foodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'] },
  foodName: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fats: Number,
  fiber: Number
});

module.exports = mongoose.model('FoodLog', foodLogSchema);
