import { useEffect, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const WeeklyChart = ({ token }) => {
  const [calorieData, setCalorieData] = useState(null);
  const [macroData, setMacroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeeklyData();
  }, []);

  const fetchWeeklyData = async () => {
    try {
      // Fetch weekly calories
      const calorieRes = await fetch('http://localhost:5000/api/weekly/calories', {
        headers: { 'x-auth-token': token }
      });
      const calorieChartData = await calorieRes.json();

      // Fetch weekly macros
      const macroRes = await fetch('http://localhost:5000/api/weekly/macros', {
        headers: { 'x-auth-token': token }
      });
      const macroChartData = await macroRes.json();

      setCalorieData(calorieChartData);
      setMacroData(macroChartData);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching weekly data:', err);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading charts...</div>;
  if (!calorieData || !macroData) return <div>No data available</div>;

  // Calorie chart data
  const calorieChartConfig = {
    labels: calorieData.map(d => d.date),
    datasets: [
      {
        label: 'Daily Calories',
        data: calorieData.map(d => d.calories),
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#667eea',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }
    ]
  };

  // Macro chart data
  const macroChartConfig = {
    labels: macroData.map(d => d.date),
    datasets: [
      {
        label: 'Protein (g)',
        data: macroData.map(d => d.protein),
        backgroundColor: 'rgba(255, 107, 107, 0.7)',
        borderColor: '#ff6b6b',
        borderWidth: 2
      },
      {
        label: 'Carbs (g)',
        data: macroData.map(d => d.carbs),
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: '#36a2eb',
        borderWidth: 2
      },
      {
        label: 'Fats (g)',
        data: macroData.map(d => d.fats),
        backgroundColor: 'rgba(255, 206, 86, 0.7)',
        borderColor: '#ffce56',
        borderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { size: 14, weight: 'bold' },
          padding: 15
        }
      },
      title: {
        display: false
      }
    },
    layout: {
      padding: {
        top: 10,
        bottom: 10,
        left: 8,
        right: 8
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { font: { size: 12 } }
      },
      x: {
        ticks: { font: { size: 12 } }
      }
    }
  };

  return (
    <div className="weekly-charts">
      <div className="chart-container">
        <h2>📊 Weekly Calorie Trend</h2>
        <Line 
          data={calorieChartConfig}
          options={chartOptions}
        />
      </div>

      <div className="chart-container">
        <h2>💪 Weekly Macro Breakdown</h2>
        <Bar 
          data={macroChartConfig}
          options={chartOptions}
        />
      </div>
    </div>
  );
};

export default WeeklyChart;
