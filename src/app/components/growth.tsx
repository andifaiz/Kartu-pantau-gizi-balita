'use client';

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { Pengukuran } from '@/lib/googlesheet';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

interface GrowthChartProps {
  pengukuran: Pengukuran[];
  type: 'bb' | 'tb';
}

export default function GrowthChart({ pengukuran, type }: GrowthChartProps) {
  // Gunakan bulanLabel (tanggal pengukuran) sebagai label X-axis
  const labels = pengukuran.map((p) => p.bulanLabel || p.tanggal);
  const dataValues = pengukuran.map((p) => (type === 'bb' ? p.bb : p.tb));

  const data = {
    labels,
    datasets: [
      {
        label: type === 'bb' ? 'Berat Badan (kg)' : 'Tinggi Badan (cm)',
        data: dataValues,
        borderColor: type === 'bb' ? '#2F73DA' : '#309666',
        backgroundColor:
          type === 'bb'
            ? 'rgba(47, 115, 218, 0.08)'
            : 'rgba(48, 150, 102, 0.08)',
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: type === 'bb' ? '#2F73DA' : '#309666',
        pointBorderWidth: 2.5,
        pointHoverBorderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#27364A',
        bodyColor: '#27364A',
        borderColor: type === 'bb' ? '#2F73DA' : '#309666',
        borderWidth: 1.5,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        titleFont: {
          size: 13,
          weight: 600,
        },
        bodyFont: {
          size: 14,
          weight: 500,
        },
        callbacks: {
          title: function (context: any) {
            return context[0].label;
          },
          label: function (context: any) {
            const value = context.parsed.y;
            return `${value} ${type === 'bb' ? 'kg' : 'cm'}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          color: '#5E6A7C',
          font: {
            size: 11,
            weight: 500,
          },
          padding: 8,
        },
        border: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(94, 106, 124, 0.08)',
          drawBorder: false,
        },
        ticks: {
          color: '#5E6A7C',
          font: {
            size: 11,
            weight: 500,
          },
          padding: 8,
          callback: function (value: any) {
            return value + (type === 'bb' ? ' kg' : ' cm');
          },
        },
        border: {
          display: false,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  return (
    <div className="h-64 md:h-72">
      <Line data={data} options={options} />
    </div>
  );
}