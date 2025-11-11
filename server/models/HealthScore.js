const mongoose = require('mongoose');

const healthScoreSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  score: { type: Number, min: 0, max: 100 },
  caloriesConsumed: Number,
  proteinIntake: Number,
  carbsIntake: Number,
  fatsIntake: Number,
  varietyScore: Number,
  balanceScore: Number
});

module.exports = mongoose.model('HealthScore', healthScoreSchema);
