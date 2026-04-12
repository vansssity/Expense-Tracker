import { useState } from 'react';
import { Plus } from 'lucide-react';

const expenseCategories = ['Food & Dining', 'Shopping', 'Travel & Transport', 'Clothing', 'Entertainment', 'Bills & Utilities', 'Other'];
const incomeCategories = ['Salary', 'Dividends', 'Interest Received', 'Freelance', 'Business', 'Other'];

export default function TransactionForm({ onAdd }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState(expenseCategories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount || !date) return;

    onAdd({
      text,
      amount: parseFloat(amount),
      date,
      type,
      category
    });

    setText('');
    setAmount('');
  };

  return (
    <div className="glass-card p-6 flex-col">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">Add Transaction</h3>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-slate-400">Description</label>
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Groceries, Salary..." 
            required 
            className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-slate-50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
          />
        </div>
        
        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm text-slate-400">Amount</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00" 
              step="0.01" 
              required
              className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-slate-50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm text-slate-400">Date</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-slate-50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm text-slate-400">Type</label>
            <div className="flex gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
              <button 
                type="button" 
                onClick={() => { setType('expense'); setCategory(expenseCategories[0]); }}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors ${type === 'expense' ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Expense
              </button>
              <button 
                type="button" 
                onClick={() => { setType('income'); setCategory(incomeCategories[0]); }}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors ${type === 'income' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Income
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm text-slate-400">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-slate-50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            >
              {(type === 'income' ? incomeCategories : expenseCategories).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          className="mt-4 flex items-center justify-center gap-2 p-4 bg-gradient-to-br from-orange-500 to-orange-600 font-bold rounded-xl hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(249,115,22,0.4)] transition-all"
        >
          Add Transaction <Plus size={18} />
        </button>
      </form>
    </div>
  );
}
