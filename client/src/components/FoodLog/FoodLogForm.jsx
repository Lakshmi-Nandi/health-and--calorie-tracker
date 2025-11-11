import { useState } from 'react';
import './FoodLogForm.css';


const FoodLogForm = ({ user, token, onSuccess }) => {
  const [formData, setFormData] = useState({
    mealType: 'breakfast',
    foodName: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [correctedFood, setCorrectedFood] = useState('');


  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setMessage('');
    setCorrectedFood('');
    
    try {
      const res = await fetch(`http://localhost:5000/api/nutrition/search?query=${encodeURIComponent(searchQuery)}`, {
        headers: { 'x-auth-token': token }
      });
      const data = await res.json();
      
      if (data && data.calories) {
        // FIXED: Get the correct food name from foundItems array (has correct spelling)
        const correctFoodName = data.foundItems && data.foundItems.length > 0 
          ? data.foundItems[0] 
          : data.foodName || searchQuery;
        
        setCorrectedFood(correctFoodName);
        
        setFormData({
          ...formData,
          foodName: correctFoodName, // FIXED: Now displays correct spelling
          calories: Math.round(data.calories),
          protein: Math.round(data.protein_g || 0),
          carbs: Math.round(data.carbohydrates_total_g || 0),
          fats: Math.round(data.fat_total_g || 0)
        });
        
        // Show message with correct spelling comparison
        if (correctFoodName.toLowerCase() !== searchQuery.toLowerCase()) {
          setMessage(`✅ Found "${correctFoodName}" (corrected from "${searchQuery}")`);
        } else {
          setMessage('✅ Food found!');
        }
      } else {
        setMessage('⚠️ Not found. Enter manually.');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Error searching.');
    }
    setLoading(false);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.foodName.trim() || !formData.calories) {
      setMessage('❌ Please fill food name and calories');
      return;
    }


    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/foodlog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(formData)
      });


      if (res.ok) {
        setMessage('✅ Logged successfully!');
        setFormData({
          mealType: 'breakfast',
          foodName: '',
          calories: '',
          protein: '',
          carbs: '',
          fats: ''
        });
        setSearchQuery('');
        setCorrectedFood('');
        
        setTimeout(() => {
          onSuccess();
        }, 1500);
      } else {
        setMessage('❌ Error logging food');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Connection error');
    }
    setLoading(false);
  };


  return (
    <div className="food-log-form">
      <h2>📝 Log Your Meal</h2>
      
      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : message.includes('⚠️') ? 'warning' : 'error'}`}>
          {message}
        </div>
      )}


      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search (try typos like 'chiken')"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? '...' : '🔍'}
        </button>
      </div>


      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-col">
            <label>Meal Type</label>
            <select
              value={formData.mealType}
              onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </select>
          </div>


          <div className="form-col">
            <label>Food Name</label>
            <input
              type="text"
              placeholder="Food name"
              value={formData.foodName}
              onChange={(e) => setFormData({ ...formData, foodName: e.target.value })}
              required
            />
          </div>
        </div>


        <div className="form-row">
          <div className="form-col">
            <label>Calories</label>
            <input
              type="number"
              placeholder="0"
              value={formData.calories}
              onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
              required
            />
          </div>


          <div className="form-col">
            <label>Protein (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.protein}
              onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
            />
          </div>
        </div>


        <div className="form-row">
          <div className="form-col">
            <label>Carbs (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.carbs}
              onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
            />
          </div>


          <div className="form-col">
            <label>Fats (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.fats}
              onChange={(e) => setFormData({ ...formData, fats: e.target.value })}
            />
          </div>
        </div>


        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? '⏳ Logging...' : '✅ Log Food'}
        </button>
      </form>
    </div>
  );
};


export default FoodLogForm;
