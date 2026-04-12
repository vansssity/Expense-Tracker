import React from 'react';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Doughnut, Chart } from 'react-chartjs-2';

ChartJS.register(...registerables);

export default function Analytics({ transactions, income, expense }) {
  // Doughnut Chart Data
  const doughnutData = {
    labels: ['Income', 'Expenses'],
    datasets: [{
      data: [income, expense],
      backgroundColor: ['#10b981', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };
  
  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#f8fafc' } }
    }
  };

  // Trend Chart Data
  const monthlyData = {};
  const sortedTx = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  sortedTx.forEach(tx => {
    const monthYear = tx.date.substring(0, 7);
    if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = { income: 0, expense: 0 };
    }
    if (tx.type === 'income') {
        monthlyData[monthYear].income += tx.amount;
    } else {
        monthlyData[monthYear].expense += tx.amount;
    }
  });

  const labels = Object.keys(monthlyData);
  const incomeData = labels.map(label => monthlyData[label].income);
  const expenseData = labels.map(label => monthlyData[label].expense);
  const savingsData = labels.map(label => monthlyData[label].income - monthlyData[label].expense);

  const trendData = {
    labels: labels,
    datasets: [
        {
            type: 'bar',
            label: 'Income',
            data: incomeData,
            backgroundColor: 'rgba(16, 185, 129, 0.7)',
            order: 2,
            borderRadius: 4
        },
        {
            type: 'bar',
            label: 'Expense',
            data: expenseData,
            backgroundColor: 'rgba(239, 68, 68, 0.7)',
            order: 3,
            borderRadius: 4
        },
        {
            type: 'line',
            label: 'Net Savings',
            data: savingsData,
            borderColor: '#f97316',
            backgroundColor: '#f97316',
            borderWidth: 2,
            tension: 0.3,
            order: 1
        }
    ]
  };

  const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { ticks: { color: '#a3a3a3' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#a3a3a3' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    },
    plugins: {
      legend: { position: 'bottom', labels: { color: '#f8fafc' } }
    }
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="glass-card p-6 col-span-1">
        <h3 className="text-xl font-semibold mb-4">Income vs Expenses</h3>
        <div className="h-[250px] relative">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
      <div className="glass-card p-6 col-span-1 md:col-span-2">
        <h3 className="text-xl font-semibold mb-4">Monthly Trend</h3>
        <div className="h-[250px] relative">
          <Chart type='bar' data={trendData} options={trendOptions} />
        </div>
      </div>
    </section>
  );
}
