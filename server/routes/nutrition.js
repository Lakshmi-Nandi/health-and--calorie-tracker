const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getNutritionInfo, getNutritionInfoMultiple } = require('../services/nutritionService');

/**
 * GET /api/nutrition/search
 * Search for nutrition information for one or multiple foods
 * Supports fuzzy search with typo tolerance and quantity parsing
 * 
 * Query Parameters:
 *   - query (required): Food name(s) separated by comma or "and"
 *     Examples: "egg", "2 eggs, 1 cup rice", "chicken and dal"
 * 
 * Headers:
 *   - x-auth-token (required): JWT authentication token
 * 
 * Response:
 *   {
 *     "calories": number,
 *     "protein_g": number,
 *     "carbohydrates_total_g": number,
 *     "fat_total_g": number,
 *     "foundItems": string[],
 *     "notFoundItems": string[]
 *   }
 */
router.get('/search', auth, async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: "Query required" });

  // Decide which function to use: if comma or "and" present, use multiple
  const isMulti = query.includes(',') || query.match(/\band\b/gi);

  try {
    let result;
    if (isMulti) {
      // Multiple foods: e.g., "2 eggs, 1 cup rice" or "chicken and dal"
      result = await getNutritionInfoMultiple(query);
      
      // Validation: Check if any foods were found
      if (result.foundItems.length === 0) {
        return res.status(404).json({ 
          error: "No foods found in database",
          searched: query,
          suggestion: "Try searching for individual foods or check spelling"
        });
      }
    } else {
      // Single food search: e.g., "egg", "chiken", "2 paneer"
      const data = await getNutritionInfo(query);
      result = { 
        calories: data.calories,
        protein_g: data.protein_g,
        carbohydrates_total_g: data.carbohydrates_total_g,
        fat_total_g: data.fat_total_g,
        foundItems: [data.foodName], // FIXED: Uses correct spelling from backend
        notFoundItems: []
      };
    }

    // Success response with proper formatting
    return res.status(200).json({
      success: true,
      calories: Math.round(result.calories),
      protein_g: Math.round(result.protein_g * 10) / 10,
      carbohydrates_total_g: Math.round(result.carbohydrates_total_g * 10) / 10,
      fat_total_g: Math.round(result.fat_total_g * 10) / 10,
      foundItems: result.foundItems,
      notFoundItems: result.notFoundItems,
      totalItemsSearched: (result.foundItems.length + result.notFoundItems.length),
      timestamp: new Date().toISOString()
    });
    
  } catch (err) {
    console.error('❌ Nutrition Search Error:', err);
    return res.status(404).json({ 
      error: err.message || "Food not found",
      timestamp: new Date().toISOString()
    });
  }
});

/**
 * GET /api/nutrition/list
 * Get list of all available foods in database
 * (Optional - useful for frontend autocomplete)
 */
router.get('/list', auth, async (req, res) => {
  try {
    // This endpoint can be used to get all available foods for autocomplete
    // Implement based on your database if needed
    
    return res.status(200).json({
      message: "Available foods endpoint",
      note: "Implement based on your nutrition database"
    });
  } catch (err) {
    console.error('❌ List Error:', err);
    return res.status(500).json({ 
      error: "Failed to retrieve food list"
    });
  }
});

/**
 * Error handling middleware for this router
 */
router.use((err, req, res, next) => {
  console.error('❌ Nutrition Router Error:', err);
  
  return res.status(500).json({
    error: "An error occurred in nutrition service",
    message: process.env.NODE_ENV === 'development' ? err.message : "Please try again later",
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
