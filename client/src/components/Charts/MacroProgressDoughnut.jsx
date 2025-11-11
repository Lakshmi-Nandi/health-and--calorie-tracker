import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function MacroProgressDoughnut({ goals, totals }) {
  const today = new Date().toLocaleDateString();

  const data = {
    labels: [
      'Protein Filled', 'Protein Remaining',
      'Carbs Filled', 'Carbs Remaining',
      'Fats Filled', 'Fats Remaining'
    ],
    datasets: [
      {
        data: [
          Math.min(totals.protein, goals.protein),
          Math.max(goals.protein - totals.protein, 0),
          Math.min(totals.carbs, goals.carbs),
          Math.max(goals.carbs - totals.carbs, 0),
          Math.min(totals.fats, goals.fats),
          Math.max(goals.fats - totals.fats, 0)
        ],
        backgroundColor: [
          '#f87171', '#fff',
          '#60a5fa', '#fff',
          '#fbbf24', '#fff'
        ],
        borderColor: [
          '#f87171', '#f87171',
          '#60a5fa', '#60a5fa',
          '#fbbf24', '#fbbf24'
        ],
        borderWidth: 2.5
      }
    ]
  };

  // Calculate percentages
  const percent = {
    protein: goals.protein ? Math.round((totals.protein / goals.protein) * 100) : 0,
    carbs: goals.carbs ? Math.round((totals.carbs / goals.carbs) * 100) : 0,
    fats: goals.fats ? Math.round((totals.fats / goals.fats) * 100) : 0
  };

  return (
    <div style={{ width: '100%', maxWidth: '350px', margin: '0 auto', textAlign: 'center', padding: '20px' }}>
      <div style={{ fontWeight: 600, fontSize: 16, color: "#666", marginBottom: 12 }}>
        Today's Progress - {today}
      </div>
      <Doughnut
        data={data}
        options={{
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const value = context.parsed;
                  return `${context.label}: ${value}g`;
                }
              }
            }
          },
          cutout: '62%',
          maintainAspectRatio: true
        }}
      />
      <div style={{ marginTop: 18, fontSize: 17, fontWeight: 'bold', color: '#15803d' }}>
        Today's Macro Progress
      </div>
      <div style={{ marginTop: 14, fontSize: 15 }}>
        <span style={{ color: '#f87171', fontWeight: 560 }}>Protein:</span> {percent.protein}% &nbsp;
        <span style={{ color: '#60a5fa', fontWeight: 560 }}>Carbs:</span> {percent.carbs}% &nbsp;
        <span style={{ color: '#fbbf24', fontWeight: 560 }}>Fats:</span> {percent.fats}%
      </div>
    </div>
  );
}

export default MacroProgressDoughnut;
