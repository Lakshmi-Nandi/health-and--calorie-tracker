const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { calculateHealthScore } = require('../services/healthScoreService');
const HealthScore = require('../models/HealthScore');

router.get('/:date', auth, async (req, res) => {
  try {
    const score = await calculateHealthScore(req.user.id, req.params.date);
    
    const healthScore = new HealthScore({
      userId: req.user.id,
      date: new Date(req.params.date),
      score: score
    });
    
    await healthScore.save();
    res.json({ score });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
