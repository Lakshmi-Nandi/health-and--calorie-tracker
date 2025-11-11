const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Simple knowledge base for health questions
const knowledgeBase = {
  protein: "Protein is essential for muscle growth and repair. Good sources include eggs, chicken, paneer, dal, yogurt, and fish. Aim for 50-100g daily depending on your goals.",
  
  carbs: "Carbohydrates provide energy for your body. Include whole grains, rice, roti, oats, and fruits. Avoid excess refined carbs.",
  
  fats: "Healthy fats support hormone production and nutrient absorption. Include nuts, seeds, olive oil, and ghee in moderation.",
  
  calories: "Calories are units of energy. Your daily goal depends on age, weight, and activity level. A typical adult needs 1800-2500 calories.",
  
  hydration: "Drink at least 6-8 glasses of water daily. Proper hydration supports metabolism, energy, and overall health.",
  
  breakfast: "A good breakfast should include protein, carbs, and healthy fats. Examples: Eggs with toast, oats with milk and fruits, or paneer with roti.",
  
  weight: "To lose weight, eat in a calorie deficit (consume less than you burn). To gain weight, eat in a surplus. Combine with exercise for best results.",
  
  exercise: "Exercise improves fitness and burns calories. Aim for 150 minutes of moderate activity weekly. Combine cardio with strength training.",
  
  snack: "Healthy snacks: Fruits, nuts, yogurt, seeds, whole grain crackers. Avoid sugary and fried foods.",
  
  meal: "Space meals 3-4 hours apart. Eat 3-4 meals daily with healthy snacks if needed. Listen to your hunger cues.",
  
  default: "I can help with nutrition, diet, calories, health tips, and fitness advice! Ask me about proteins, carbs, fats, hydration, meals, and more."
};

// POST /api/chatbot
router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || message.trim() === '') {
      return res.json({ response: "Please ask me a question about nutrition or health!" });
    }

    const lowerMessage = message.toLowerCase();

    // Search through knowledge base
    let response = knowledgeBase.default;

    for (const [key, value] of Object.entries(knowledgeBase)) {
      if (lowerMessage.includes(key)) {
        response = value;
        break;
      }
    }

    res.json({ response });
  } catch (err) {
    console.error('Chatbot error:', err);
    res.status(500).json({ response: "Sorry, something went wrong. Please try again." });
  }
});

module.exports = router;
