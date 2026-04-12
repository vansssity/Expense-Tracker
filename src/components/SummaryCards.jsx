import { Scale, TrendingUp, TrendingDown } from 'lucide-react';

export default function SummaryCards({ income, expense, balance }) {
  const formatMoney = (amount) => {
    return Math.abs(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="glass-card p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform hover:shadow-2xl">
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/5 text-orange-500 text-2xl">
          <Scale />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2">Total Balance</h3>
          <h2 className="text-3xl font-bold">₹{formatMoney(balance)}</h2>
        </div>
      </div>

      <div className="glass-card p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform hover:shadow-2xl">
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-emerald-500/10 text-emerald-500 text-2xl">
          <TrendingUp />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2">Income</h3>
          <h2 className="text-3xl font-bold text-emerald-500">+₹{formatMoney(income)}</h2>
        </div>
      </div>

      <div className="glass-card p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform hover:shadow-2xl">
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-red-500/10 text-red-500 text-2xl">
          <TrendingDown />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-2">Expenses</h3>
          <h2 className="text-3xl font-bold text-red-500">-₹{formatMoney(expense)}</h2>
        </div>
      </div>
    </section>
  );
}
