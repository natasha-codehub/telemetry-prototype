import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function SparklineChart({ history }) {
  const labels = history.map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (history.length - 1 - i));
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const data = {
    labels,
    datasets: [
      {
        data: history,
        borderColor: '#0070d2',
        backgroundColor: 'rgba(0,112,210,0.08)',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => `${ctx.parsed.y}% fill`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          maxTicksLimit: 6,
          font: { size: 11 },
          color: '#54698d',
        },
        grid: { display: false },
      },
      y: {
        min: 0,
        max: 100,
        ticks: {
          callback: v => `${v}%`,
          font: { size: 11 },
          color: '#54698d',
        },
        grid: { color: '#f0f0f0' },
      },
    },
  };

  return (
    <div style={{ height: 180 }}>
      <Line data={data} options={options} />
    </div>
  );
}
