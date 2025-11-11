const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/foodlog', require('./routes/foodLog'));
app.use('/api/nutrition', require('./routes/nutrition'));
app.use('/api/healthscore', require('./routes/healthScore'));
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/weekly', require('./routes/weeklyStats'));
app.use('/api/aisuggestion', require('./routes/aisuggestion'));
// Add this line with other routes:
app.use('/api/chatbot', require('./routes/chatbot'));



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
