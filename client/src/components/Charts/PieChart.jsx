import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ data }) => {
  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <Pie 
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }}
      />
    </div>
  );
};

export default PieChart;
