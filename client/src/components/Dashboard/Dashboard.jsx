import { useState, useEffect } from 'react';
import './Dashboard.css';
import WeeklyChart from '../Charts/WeeklyChart';
import '../Charts/WeeklyChart.css';
import SuggestionCard from '../Suggestions/SuggestionCard';
import '../Suggestions/SuggestionCard.css';
import Chatbot from '../Chatbot/Chatbot';
import { Line, Pie } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);



const Dashboard = ({ user, token, onRefresh }) => {
  const [todayLogs, setTodayLogs] = useState([]);
  const [healthScore, setHealthScore] = useState(0);
  const [totals, setTotals] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0
  });

  useEffect(() => {
    fetchTodayData();
  }, []);

  const fetchTodayData = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // Fetch food logs
      const logsRes = await fetch(`http://localhost:5000/api/foodlog/${today}`, {
        headers: { 'x-auth-token': token }
      });
      const logs = await logsRes.json();
      setTodayLogs(logs || []);
      
      // Calculate totals
      const calculatedTotals = (logs || []).reduce((acc, log) => {
        acc.calories += log.calories || 0;
        acc.protein += log.protein || 0;
        acc.carbs += log.carbs || 0;
        acc.fats += log.fats || 0;
        return acc;
      }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
      
      setTotals(calculatedTotals);
      
      // Fetch health score
      try {
        const scoreRes = await fetch(`http://localhost:5000/api/healthscore/${today}`, {
          headers: { 'x-auth-token': token }
        });
        const scoreData = await scoreRes.json();
        setHealthScore(scoreData.score || 0);
      } catch (err) {
        console.error('Error fetching health score:', err);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  const remainingCalories = (user?.dailyCalorieGoal || 2000) - totals.calories;
  const progressPercentage = (totals.calories / (user?.dailyCalorieGoal || 2000)) * 100;

  // Chart data
  const totalMacroCalories = (totals.protein * 4) + (totals.carbs * 4) + (totals.fats * 9);
  const carbPercent = totalMacroCalories > 0 ? Math.round((totals.carbs * 4 / totalMacroCalories) * 100) : 0;
  const fatPercent = totalMacroCalories > 0 ? Math.round((totals.fats * 9 / totalMacroCalories) * 100) : 0;
  const proteinPercent = totalMacroCalories > 0 ? Math.round((totals.protein * 4 / totalMacroCalories) * 100) : 0;

  const macroData = {
    labels: ['Carbs', 'Fats', 'Proteins'],
    datasets: [
      {
        data: [carbPercent, fatPercent, proteinPercent],
        backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'],
        hoverOffset: 30,
      },
    ],
  };

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      
      {/* Daily Summary Cards */}
      <div className="summary-cards">
        <div className="card">
          <h3>Calories Today</h3>
          <p className="big-number">{totals.calories}</p>
          <p className="small-text">Goal: {user?.dailyCalorieGoal || 2000}</p>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div className="card">
          <h3>Remaining</h3>
          <p className="big-number">{Math.max(0, remainingCalories)}</p>
          <p className="small-text">calories left</p>
        </div>
        
        <div className="card health-score">
          <h3>Health Score</h3>
          <p className={`big-number ${healthScore >= 75 ? 'green' : healthScore >= 40 ? 'yellow' : 'red'}`}>
            {healthScore}
          </p>
          <p className="small-text">out of 100</p>
        </div>
      </div>

      {/* Macro Breakdown */}
      <div className="macro-section">
        <h2>Today's Macros (in calories)</h2>
        <div className="macro-cards">
          <div className="macro-card protein">
            <h4>Protein</h4>
            <p className="macro-value">{Math.round(totals.protein * 4)}</p>
            <p className="macro-label">calories</p>
            <p className="macro-amount">{totals.protein}g</p>
          </div>
          <div className="macro-card carbs">
            <h4>Carbs</h4>
            <p className="macro-value">{Math.round(totals.carbs * 4)}</p>
            <p className="macro-label">calories</p>
            <p className="macro-amount">{totals.carbs}g</p>
          </div>
          <div className="macro-card fats">
            <h4>Fats</h4>
            <p className="macro-value">{Math.round(totals.fats * 9)}</p>
            <p className="macro-label">calories</p>
            <p className="macro-amount">{totals.fats}g</p>
          </div>
        </div>
      </div>

      {/* Charts Container */}
      <div className="charts-wrapper">
        <section className="chart-card">
          <div className="chart-card-header">
            <h2>Today's Macro Breakdown (%)</h2>
          </div>
          <div className="chart-card-body">
            <Pie
              data={macroData}
              options={{
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
              }}
            />
          </div>
        </section>

        <section className="chart-card weekly-card">
          <div className="chart-card-header">
            <h2>Weekly Insights</h2>
          </div>
          <WeeklyChart token={token} />
        </section>
      </div>

      {/* AI Suggestion */}
      <SuggestionCard token={token} />

      <div className="recent-meals">
        <h2>Today's Meals</h2>
        {todayLogs.length === 0 ? (
          <p className="no-meals">No meals logged yet today. Start tracking!</p>
        ) : (
          <div className="meals-list">
            {todayLogs.map((log) => (
              <div key={log._id} className="meal-item">
                <div>
                  <h4>{log.foodName}</h4>
                  <span className="meal-type">{log.mealType}</span>
                </div>
                <div className="meal-stats">
                  <span>{log.calories} cal</span>
                  <span>P: {log.protein}g</span>
                  <span>C: {log.carbs}g</span>
                  <span>F: {log.fats}g</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Add to Dashboard return: */}
      <Chatbot token={token} />
    </div>
  );
};

export default Dashboard;
