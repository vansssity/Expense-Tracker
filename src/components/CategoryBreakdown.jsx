import React from 'react';

export default function CategoryBreakdown({ expenses, totalExpense }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="glass-card p-6 h-full flex flex-col items-center justify-center">
        <h3 className="text-xl font-semibold mb-6 w-full text-left">Expense Breakdown</h3>
        <div className="text-slate-500 italic pb-8">No expenses yet</div>
      </div>
    );
  }

  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

  const colors = {
    'Food & Dining': 'bg-amber-500',
    'Shopping': 'bg-pink-500',
    'Travel & Transport': 'bg-blue-500',
    'Clothing': 'bg-purple-500',
    'Entertainment': 'bg-teal-500',
    'Bills & Utilities': 'bg-slate-500',
    'Other': 'bg-slate-400'
  };

  return (
    <div className="glass-card p-6 h-full max-h-[600px] flex flex-col">
      <h3 className="text-xl font-semibold mb-6">Expense Breakdown</h3>
      <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2 flex-1">
        {sortedCategories.map(([catTitle, catAmount]) => {
          const percentage = totalExpense > 0 ? (catAmount / totalExpense) * 100 : 0;
          const bgClass = colors[catTitle] || 'bg-slate-400';
          return (
            <div key={catTitle} className="flex flex-col gap-1.5">
               <div className="flex justify-between text-sm items-center">
                 <span className="font-medium text-slate-200">{catTitle}</span>
                 <span className="text-slate-400 text-xs">
                    ₹{catAmount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})} 
                    <span className="ml-1 opacity-75">({percentage.toFixed(1)}%)</span>
                 </span>
               </div>
               <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                 <div 
                   className={`h-full rounded-full ${bgClass} transition-all duration-1000 ease-out`} 
                   style={{ width: `${percentage}%` }}
                 />
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
