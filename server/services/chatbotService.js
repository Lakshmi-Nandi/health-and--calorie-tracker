const chatbotResponses = {
  greetings: ['hi', 'hello', 'hey', 'good morning', 'good evening'],
  calories: ['calorie', 'calories', 'kcal'],
  protein: ['protein', 'protien'],
  carbs: ['carb', 'carbs', 'carbohydrate'],
  healthy: ['healthy', 'health', 'nutritious']
};

const getChatbotResponse = (userMessage) => {
  const message = userMessage.toLowerCase();
  
  // Greeting responses
  if (chatbotResponses.greetings.some(word => message.includes(word))) {
    return 'Hello! I\'m your nutrition assistant. I can help you with calorie information, nutrition advice, and healthy eating tips. What would you like to know?';
  }
  
  // Calorie queries
  if (message.includes('how many calories') || message.includes('calories in')) {
    if (message.includes('roti')) {
      return '1 medium roti (chapati) contains approximately 70-80 calories. It\'s a good source of carbohydrates and fiber.';
    }
    if (message.includes('rice')) {
      return '1 cup of cooked white rice contains about 200 calories. Brown rice has similar calories but more fiber and nutrients.';
    }
    if (message.includes('egg')) {
      return '1 large boiled egg contains about 78 calories and 6g of protein. Eggs are an excellent protein source!';
    }
    return 'Please specify the food item you want to know about. For example: "How many calories in 1 roti?"';
  }
  
  // Protein queries
  if (chatbotResponses.protein.some(word => message.includes(word))) {
    return 'Good protein sources include: eggs (6g per egg), chicken breast (31g per 100g), paneer (18g per 100g), dal (9g per 100g cooked), and Greek yogurt (10g per 100g).';
  }
  
  // Healthy eating
  if (chatbotResponses.healthy.some(word => message.includes(word))) {
    return 'For a healthy diet: 1) Eat balanced meals with protein, carbs, and healthy fats. 2) Include plenty of vegetables. 3) Stay hydrated. 4) Avoid processed foods. 5) Practice portion control.';
  }
  
  // Weight loss
  if (message.includes('lose weight') || message.includes('weight loss')) {
    return 'For healthy weight loss: Create a calorie deficit of 300-500 calories daily, focus on protein and fiber, exercise regularly, drink plenty of water, and get adequate sleep.';
  }
  
  // Default response
  return 'I can help you with: calorie information, nutrition facts, healthy eating tips, and meal suggestions. What would you like to know?';
};

module.exports = { getChatbotResponse };
