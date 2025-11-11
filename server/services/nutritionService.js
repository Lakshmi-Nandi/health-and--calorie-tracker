const fuzzysort = require('fuzzysort');


// Enhanced Indian foods database
const indianFoodsDB = {
  'roti': { calories: 70, protein_g: 3, carbohydrates_total_g: 14, fat_total_g: 0.5 },
  'chapati': { calories: 70, protein_g: 3, carbohydrates_total_g: 14, fat_total_g: 0.5 },
  'rice': { calories: 200, protein_g: 4, carbohydrates_total_g: 45, fat_total_g: 0.3 },
  'white rice': { calories: 200, protein_g: 4, carbohydrates_total_g: 45, fat_total_g: 0.3 },
  'brown rice': { calories: 215, protein_g: 5, carbohydrates_total_g: 45, fat_total_g: 1.8 },
  'egg': { calories: 78, protein_g: 6, carbohydrates_total_g: 0.6, fat_total_g: 5.5 },
  'eggs': { calories: 78, protein_g: 6, carbohydrates_total_g: 0.6, fat_total_g: 5.5 },
  'chicken': { calories: 165, protein_g: 31, carbohydrates_total_g: 0, fat_total_g: 3.6 },
  'paneer': { calories: 370, protein_g: 25, carbohydrates_total_g: 5, fat_total_g: 29 },
  'dal': { calories: 230, protein_g: 16, carbohydrates_total_g: 38, fat_total_g: 1 },
  'lentil': { calories: 230, protein_g: 16, carbohydrates_total_g: 38, fat_total_g: 1 },
  'lentils': { calories: 230, protein_g: 16, carbohydrates_total_g: 38, fat_total_g: 1 },
  'milk': { calories: 60, protein_g: 3, carbohydrates_total_g: 5, fat_total_g: 3 },
  'yogurt': { calories: 100, protein_g: 10, carbohydrates_total_g: 4, fat_total_g: 0.5 },
  'curd': { calories: 100, protein_g: 10, carbohydrates_total_g: 4, fat_total_g: 0.5 },
  'banana': { calories: 105, protein_g: 1.3, carbohydrates_total_g: 27, fat_total_g: 0.3 },
  'apple': { calories: 95, protein_g: 0.5, carbohydrates_total_g: 25, fat_total_g: 0.3 },
  'bread': { calories: 79, protein_g: 2.7, carbohydrates_total_g: 14, fat_total_g: 1 },
  'butter': { calories: 717, protein_g: 0.9, carbohydrates_total_g: 0, fat_total_g: 81 },
  'oil': { calories: 884, protein_g: 0, carbohydrates_total_g: 0, fat_total_g: 100 },
  'ghee': { calories: 884, protein_g: 0, carbohydrates_total_g: 0, fat_total_g: 100 },
  'fish': { calories: 100, protein_g: 20, carbohydrates_total_g: 0, fat_total_g: 1 },
  'meat': { calories: 250, protein_g: 26, carbohydrates_total_g: 0, fat_total_g: 15 },
  'mutton': { calories: 250, protein_g: 26, carbohydrates_total_g: 0, fat_total_g: 15 },
  'bean': { calories: 127, protein_g: 9, carbohydrates_total_g: 23, fat_total_g: 0.4 },
  'beans': { calories: 127, protein_g: 9, carbohydrates_total_g: 23, fat_total_g: 0.4 },
  'peas': { calories: 81, protein_g: 5.4, carbohydrates_total_g: 14, fat_total_g: 0.4 },
  'carrot': { calories: 41, protein_g: 0.9, carbohydrates_total_g: 10, fat_total_g: 0.2 },
  'potato': { calories: 77, protein_g: 2, carbohydrates_total_g: 17, fat_total_g: 0.1 },
  'tomato': { calories: 18, protein_g: 0.9, carbohydrates_total_g: 3.9, fat_total_g: 0.2 },
  'onion': { calories: 40, protein_g: 1.1, carbohydrates_total_g: 9, fat_total_g: 0.1 },
  'spinach': { calories: 23, protein_g: 2.9, carbohydrates_total_g: 3.6, fat_total_g: 0.4 },
  'broccoli': { calories: 55, protein_g: 3.7, carbohydrates_total_g: 11, fat_total_g: 0.6 },
  'cucumber': { calories: 16, protein_g: 0.7, carbohydrates_total_g: 3.6, fat_total_g: 0.1 },
  'orange': { calories: 47, protein_g: 0.9, carbohydrates_total_g: 12, fat_total_g: 0.1 },
  'mango': { calories: 60, protein_g: 0.8, carbohydrates_total_g: 15, fat_total_g: 0.4 },
  'grapes': { calories: 69, protein_g: 0.7, carbohydrates_total_g: 18, fat_total_g: 0.2 },
  'strawberry': { calories: 32, protein_g: 0.7, carbohydrates_total_g: 7.7, fat_total_g: 0.3 },
  'watermelon': { calories: 30, protein_g: 0.6, carbohydrates_total_g: 8, fat_total_g: 0.2 },
  'pineapple': { calories: 50, protein_g: 0.5, carbohydrates_total_g: 13, fat_total_g: 0.1 },
  'almonds': { calories: 579, protein_g: 21, carbohydrates_total_g: 22, fat_total_g: 50 },
  'cashew': { calories: 553, protein_g: 18, carbohydrates_total_g: 30, fat_total_g: 44 },
  'peanuts': { calories: 567, protein_g: 26, carbohydrates_total_g: 16, fat_total_g: 49 },
  'walnuts': { calories: 654, protein_g: 15, carbohydrates_total_g: 14, fat_total_g: 65 },
  'paratha': { calories: 126, protein_g: 3, carbohydrates_total_g: 18, fat_total_g: 5 },
  'idli': { calories: 39, protein_g: 2, carbohydrates_total_g: 8, fat_total_g: 0.2 },
  'dosa': { calories: 133, protein_g: 4, carbohydrates_total_g: 22, fat_total_g: 3 },
  'samosa': { calories: 252, protein_g: 4, carbohydrates_total_g: 28, fat_total_g: 14 },
};


// Parse quantity from query (e.g., "2 eggs" → 2)
const parseQuantity = (query) => {
  const numberMatch = query.match(/(\d+)/);
  return numberMatch ? parseInt(numberMatch[1]) : 1;
};


// Fuzzy search with typo tolerance
const findBestMatch = (query) => {
  const foodNames = Object.keys(indianFoodsDB);
  
  // Clean query (remove numbers and extra spaces)
  const cleanQuery = query.replace(/\d+/g, '').trim().toLowerCase();
  
  // Use fuzzysort for typo-tolerant matching
  const results = fuzzysort.go(cleanQuery, foodNames, {
    threshold: -10000, // Allow some flexibility
    limit: 1 // Get top match
  });


  if (results.length > 0) {
    return results[0].target; // Best matching food name (THIS IS THE FIX!)
  }


  // Fallback: partial match
  for (const foodName of foodNames) {
    if (cleanQuery.includes(foodName) || foodName.includes(cleanQuery)) {
      return foodName;
    }
  }


  return null;
};


const getNutritionInfo = async (foodQuery) => {
  try {
    const query = foodQuery.toLowerCase().trim();
    console.log('🔍 Searching for:', query);


    // Find best match using fuzzy search
    const matchedFood = findBestMatch(query);


    if (matchedFood) {
      const nutrition = indianFoodsDB[matchedFood];
      const quantity = parseQuantity(query);
      
      console.log(`✅ Found: "${matchedFood}" (you searched: "${query}")`);
      console.log(`📊 Quantity: ${quantity}x`);


      // FIXED: Return the correct food name from database
      return {
        foodName: matchedFood, // Returns correct spelling (e.g., "chicken" not "chikn")
        calories: Math.round(nutrition.calories * quantity),
        protein_g: Math.round(nutrition.protein_g * quantity),
        carbohydrates_total_g: Math.round(nutrition.carbohydrates_total_g * quantity),
        fat_total_g: Math.round(nutrition.fat_total_g * quantity)
      };
    }


    console.log('❌ No match found');
    throw new Error(`Food "${query}" not found. Try: ${Object.keys(indianFoodsDB).slice(0, 5).join(', ')}...`);
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
};


// NEW: Function for searching multiple foods in one input
const getNutritionInfoMultiple = async (multiQuery) => {
  // Split into individual food strings (by ',' or 'and')
  let parts = multiQuery.split(/,|\band\b/gi).map(s => s.trim()).filter(Boolean);


  let totals = { calories: 0, protein_g: 0, carbohydrates_total_g: 0, fat_total_g: 0 };
  let foundItems = [];
  let notFoundItems = [];


  for (let part of parts) {
    try {
      // Try to get fuzzy-match nutrition for each part
      const info = await getNutritionInfo(part);
      totals.calories += info.calories;
      totals.protein_g += info.protein_g;
      totals.carbohydrates_total_g += info.carbohydrates_total_g;
      totals.fat_total_g += info.fat_total_g;
      foundItems.push(info.foodName); // FIXED: Now pushes correct spelling
    } catch (e) {
      notFoundItems.push(part);
    }
  }


  return { ...totals, foundItems, notFoundItems };
};


module.exports = { getNutritionInfo, getNutritionInfoMultiple };
