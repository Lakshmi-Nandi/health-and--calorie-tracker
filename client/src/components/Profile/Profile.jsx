import { useState, useEffect } from 'react';
import './Profile.css';

const Profile = ({ token, user, onRefresh }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    activityLevel: 'moderate',
    goalType: 'maintain',
    dailyCalorieGoal: 2000,
    dailyProteinGoal: 50,
    dailyCarbsGoal: 250,
    dailyFatsGoal: 55
  });

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [calculating, setCalculating] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || '',
        email: user.email || '',
        age: user.age || '',
        gender: user.gender || '',
        weight: user.weight || '',
        height: user.height || '',
        activityLevel: user.activityLevel || 'moderate',
        goalType: user.goalType || 'maintain',
        dailyCalorieGoal: user.dailyCalorieGoal || 2000,
        dailyProteinGoal: user.dailyProteinGoal || 50,
        dailyCarbsGoal: user.dailyCarbsGoal || 250,
        dailyFatsGoal: user.dailyFatsGoal || 55
      });
      setLoading(false);
    }
  }, [user]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    console.log('🟢 Save button clicked');
    console.log('📋 Profile before conversion:', profile);

    const dataToSend = {
      name: profile.name,
      age: profile.age ? parseInt(profile.age) : null,
      gender: profile.gender || null,
      weight: profile.weight ? parseFloat(profile.weight) : null,
      height: profile.height ? parseFloat(profile.height) : null,
      activityLevel: profile.activityLevel,
      goalType: profile.goalType,
      dailyCalorieGoal: profile.dailyCalorieGoal ? parseInt(profile.dailyCalorieGoal) : 2000,
      dailyProteinGoal: profile.dailyProteinGoal ? parseInt(profile.dailyProteinGoal) : 50,
      dailyCarbsGoal: profile.dailyCarbsGoal ? parseInt(profile.dailyCarbsGoal) : 250,
      dailyFatsGoal: profile.dailyFatsGoal ? parseInt(profile.dailyFatsGoal) : 55
    };

    console.log('📤 Data being sent:', dataToSend);

    try {
      const res = await fetch('http://localhost:5000/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(dataToSend)
      });

      console.log('📥 Response status:', res.status);

      const data = await res.json();
      console.log('📥 Response data:', data);

      if (res.ok) {
        console.log('✅ SUCCESS!');
        setMessage('✅ Profile updated successfully!');
        setEditing(false);
        setRecommendations(null);
        
        if (onRefresh && typeof onRefresh === 'function') {
          await onRefresh();
        }
        
        setTimeout(() => setMessage(''), 3000);
      } else {
        console.error('❌ FAILED:', data.error);
        setError(data.error || 'Failed to update profile');
      }
    } catch (err) {
      console.error('❌ CATCH ERROR:', err);
      setError('Failed to update profile. Is the server running?');
    }
  };

  const calculateRecommendations = async () => {
    setCalculating(true);
    setError('');
    setRecommendations(null);

    if (!profile.age || !profile.gender || !profile.weight || !profile.height) {
      setError('⚠️ Please fill in Age, Gender, Weight, and Height first');
      setCalculating(false);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/profile/calculate-calories', {
        headers: { 'x-auth-token': token }
      });

      const data = await res.json();

      if (res.ok) {
        setRecommendations(data.calculation);
        setMessage('✅ Recommendations calculated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError(data.error || 'Please fill in all profile fields first');
      }
    } catch (err) {
      console.error('Error calculating:', err);
      setError('Failed to calculate recommendations');
    } finally {
      setCalculating(false);
    }
  };

  const applyRecommendations = async () => {
    setApplying(true);
    setError('');

    console.log('🔄 Applying recommendations...');

    try {
      const res = await fetch('http://localhost:5000/api/profile/apply-recommendations', {
        method: 'POST',
        headers: { 'x-auth-token': token }
      });

      const data = await res.json();
      console.log('📥 Apply response:', data);

      if (res.ok) {
        console.log('✅ Recommendations applied:', data.newGoals);
      
        setProfile(prev => ({
          ...prev,
          dailyCalorieGoal: data.newGoals.dailyCalorieGoal,
          dailyProteinGoal: data.newGoals.dailyProteinGoal,
          dailyCarbsGoal: data.newGoals.dailyCarbsGoal,
          dailyFatsGoal: data.newGoals.dailyFatsGoal
        }));

        setMessage('✅ Recommended goals applied successfully!');
        setRecommendations(null);
      
        if (onRefresh && typeof onRefresh === 'function') {
          console.log('🔄 Calling onRefresh...');
          await onRefresh();
        }
      
        setTimeout(() => setMessage(''), 3000);
      } else {
        console.error('❌ Apply failed:', data.error);
        setError(data.error || 'Failed to apply recommendations');
      }
    } catch (err) {
      console.error('❌ Catch error:', err);
      setError('Failed to apply recommendations');
    } finally {
      setApplying(false);
    }
  };

  const calculateBMI = () => {
    if (profile.weight && profile.height) {
      const heightInMeters = profile.height / 100;
      const bmi = profile.weight / (heightInMeters * heightInMeters);
      return bmi.toFixed(1);
    }
    return 'N/A';
  };

  const getBMICategory = (bmi) => {
    if (bmi === 'N/A') return '';
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) return '(Underweight)';
    if (bmiValue < 25) return '(Normal)';
    if (bmiValue < 30) return '(Overweight)';
    return '(Obese)';
  };

  if (loading) {
    return <div className="loading">⏳ Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>👤 My Profile</h1>
        {!editing && (
          <button 
            className="btn btn-edit" 
            onClick={() => setEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        )}
      </div>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <div className="profile-content">
        {editing ? (
          // ============ EDIT MODE - OPTIMIZED TWO-COLUMN LAYOUT ============
          <form onSubmit={handleSubmit} className="profile-form">
            
            {/* LEFT COLUMN - Basic Information */}
            <div className="profile-section basic-info">
              <h2>📋 Basic Information</h2>
              
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={profile.age}
                    onChange={handleChange}
                    min="10"
                    max="120"
                    placeholder="Age"
                  />
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={profile.weight}
                    onChange={handleChange}
                    min="20"
                    max="300"
                    step="0.1"
                    placeholder="Weight"
                  />
                </div>

                <div className="form-group">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    name="height"
                    value={profile.height}
                    onChange={handleChange}
                    min="100"
                    max="250"
                    placeholder="Height"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Activity Level</label>
                <select
                  name="activityLevel"
                  value={profile.activityLevel}
                  onChange={handleChange}
                >
                  <option value="sedentary">Sedentary (no exercise)</option>
                  <option value="light">Lightly active (1-3 days/week exercise)</option>
                  <option value="moderate">Moderately active (3-5 days/week)</option>
                  {/* <option value="active">Active</option> */}
                  <option value="very_active">Very active (6-7 days/week)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Goal Type</label>
                <select
                  name="goalType"
                  value={profile.goalType}
                  onChange={handleChange}
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
            </div>

            {/* RIGHT COLUMN - Daily Nutrition Goals */}
            <div className="profile-section daily-goals">
              <h2>🎯 Daily Nutrition Goals</h2>
              <p className="section-description">
                Set manually or use Smart Calculator below
              </p>

              <div className="form-group">
                <label>Daily Calorie Goal</label>
                <input
                  type="number"
                  name="dailyCalorieGoal"
                  value={profile.dailyCalorieGoal}
                  onChange={handleChange}
                  min="1000"
                  max="5000"
                />
              </div>

              <div className="form-group">
                <label>Protein Goal (g)</label>
                <input
                  type="number"
                  name="dailyProteinGoal"
                  value={profile.dailyProteinGoal}
                  onChange={handleChange}
                  min="20"
                  max="300"
                />
              </div>

              <div className="form-group">
                <label>Carbs Goal (g)</label>
                <input
                  type="number"
                  name="dailyCarbsGoal"
                  value={profile.dailyCarbsGoal}
                  onChange={handleChange}
                  min="50"
                  max="500"
                />
              </div>

              <div className="form-group">
                <label>Fats Goal (g)</label>
                <input
                  type="number"
                  name="dailyFatsGoal"
                  value={profile.dailyFatsGoal}
                  onChange={handleChange}
                  min="20"
                  max="200"
                />
              </div>
            </div>

            {/* FULL WIDTH - Smart Calorie Calculator */}
            <div className="profile-section recommendations-section">
              <h2>🧠 Smart Calorie Calculator</h2>
              <p className="recommendation-description">
                Get personalized recommendations based on your profile using the Mifflin-St Jeor equation.
              </p>

              <button 
                type="button"
                className="btn btn-calculate"
                onClick={calculateRecommendations}
                disabled={calculating || !profile.age || !profile.gender || !profile.weight || !profile.height}
              >
                {calculating ? '⏳ Calculating...' : '🎯 Calculate Recommendations'}
              </button>

              {!profile.age || !profile.gender || !profile.weight || !profile.height ? (
                <p className="recommendation-hint">
                  💡 Fill in Age, Gender, Weight, and Height to calculate
                </p>
              ) : null}

              {recommendations && (
                <div className="recommendations-result">
                  <h3>📊 Your Personalized Recommendations</h3>

                  <div className="recommendation-info">
                    <div className="info-item">
                      <span className="info-label">BMR</span>
                      <span className="info-value">{recommendations.bmr}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">TDEE</span>
                      <span className="info-value">{recommendations.tdee}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Recommended</span>
                      <span className="info-value highlight">
                        {recommendations.recommendedCalories}
                      </span>
                    </div>
                  </div>

                  <h4>Recommended Macros:</h4>
                  <div className="macro-recommendations">
                    <div className="macro-item">
                      <span className="macro-icon">🥩</span>
                      <span className="macro-name">Protein</span>
                      <span className="macro-value">{recommendations.recommendedProtein}g</span>
                      <span className="macro-percent">
                        ({recommendations.breakdown.proteinPercentage}%)
                      </span>
                    </div>
                    <div className="macro-item">
                      <span className="macro-icon">🍞</span>
                      <span className="macro-name">Carbs</span>
                      <span className="macro-value">{recommendations.recommendedCarbs}g</span>
                      <span className="macro-percent">
                        ({recommendations.breakdown.carbsPercentage}%)
                      </span>
                    </div>
                    <div className="macro-item">
                      <span className="macro-icon">🧈</span>
                      <span className="macro-name">Fats</span>
                      <span className="macro-value">{recommendations.recommendedFats}g</span>
                      <span className="macro-percent">
                        ({recommendations.breakdown.fatsPercentage}%)
                      </span>
                    </div>
                  </div>

                  <button 
                    type="button"
                    className="btn btn-apply"
                    onClick={applyRecommendations}
                    disabled={applying}
                  >
                    {applying ? '⏳ Applying...' : '✅ Apply These Recommendations'}
                  </button>

                  <p className="recommendation-note">
                    💡 Click "Apply" to update your goals automatically
                  </p>
                </div>
              )}
            </div>

            {/* FULL WIDTH - Form Actions */}
            <div className="form-actions">
              <button type="submit" className="btn btn-save">
                💾 Save Changes
              </button>
              <button 
                type="button" 
                className="btn btn-cancel"
                onClick={() => {
                  setEditing(false);
                  setRecommendations(null);
                }}
              >
                ❌ Cancel
              </button>
            </div>
          </form>
        ) : (
          // ============ VIEW MODE - TWO-COLUMN LAYOUT ============
          <div className="profile-view">
            
            {/* LEFT COLUMN - Basic Information */}
            <div className="profile-section">
              <h2>📋 Basic Information</h2>
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{profile.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Age:</span>
                <span className="value">{profile.age || 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="label">Gender:</span>
                <span className="value">{profile.gender || 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="label">Weight:</span>
                <span className="value">{profile.weight ? `${profile.weight} kg` : 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="label">Height:</span>
                <span className="value">{profile.height ? `${profile.height} cm` : 'Not set'}</span>
              </div>
              <div className="info-row">
                <span className="label">BMI:</span>
                <span className="value">
                  {calculateBMI()} {getBMICategory(calculateBMI())}
                </span>
              </div>
              <div className="info-row">
                <span className="label">Activity Level:</span>
                <span className="value">{profile.activityLevel}</span>
              </div>
              <div className="info-row">
                <span className="label">Goal:</span>
                <span className="value">{profile.goalType} weight</span>
              </div>
            </div>

            {/* RIGHT COLUMN - Daily Nutrition Goals */}
            <div className="profile-section">
              <h2>🎯 Daily Nutrition Goals</h2>
              <div className="goals-grid">
                <div className="goal-card">
                  <div className="goal-value">{profile.dailyCalorieGoal}</div>
                  <div className="goal-label">Calories</div>
                </div>
                <div className="goal-card">
                  <div className="goal-value">{profile.dailyProteinGoal}g</div>
                  <div className="goal-label">Protein</div>
                </div>
                <div className="goal-card">
                  <div className="goal-value">{profile.dailyCarbsGoal}g</div>
                  <div className="goal-label">Carbs</div>
                </div>
                <div className="goal-card">
                  <div className="goal-value">{profile.dailyFatsGoal}g</div>
                  <div className="goal-label">Fats</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
