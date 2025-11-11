const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAISuggestions } = require('../services/aiSuggestionService');

// GET /api/aisuggestion/:date
router.get('/:date', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const date = req.params.date; // yyyy-mm-dd
    const suggestions = await getAISuggestions(userId, date);
    res.json(suggestions);
  } catch (err) {
    res.status(500).json(["Unable to generate suggestions"]);
  }
});

module.exports = router;
