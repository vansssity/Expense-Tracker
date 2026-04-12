import { Trash2, ArrowUpRight, ArrowDownLeft, Calendar, Tag } from 'lucide-react';

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-card p-6 h-full">
        <h3 className="text-xl font-semibold mb-6">Recent Transactions</h3>
        <div className="text-center p-8 text-slate-500 italic">No transactions found</div>
      </div>
    );
  }

  return (
    <div className="glass-card flex flex-col h-full max-h-[600px] overflow-hidden">
      <div className="p-6 pb-2 border-b border-white/5">
        <h3 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Transaction History</h3>
      </div>
      <ul className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {transactions.map(tx => {
          const isIncome = tx.type === 'income';
          const title = tx.description || tx.text || 'Untitled Transaction';
          return (
            <li 
              key={tx.$id || tx.id} // $id from Appwrite, or fallback to local id
              className={`group flex items-center justify-between p-4 bg-[#111] hover:bg-[#1a1a1a] border border-white/5 rounded-2xl transition-all hover:scale-[1.01] hover:shadow-lg ${isIncome ? 'hover:shadow-emerald-900/20' : 'hover:shadow-rose-900/20'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl flex items-center justify-center ${isIncome ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  {isIncome ? <ArrowUpRight size={20} strokeWidth={2.5} /> : <ArrowDownLeft size={20} strokeWidth={2.5} />}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-semibold text-slate-100">{title}</span>
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium tracking-wide">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(tx.date).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5"><Tag size={10} /> {tx.category}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`font-bold tracking-tight text-lg ${isIncome ? 'text-emerald-400' : 'text-red-400'}`}>
                  {isIncome ? '+' : '-'}&#8377;{Math.abs(tx.amount).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </span>
                <button 
                  onClick={() => onDelete(tx.$id || tx.id)}
                  title="Delete Transaction"
                  className="md:opacity-0 group-hover:opacity-100 flex items-center justify-center w-9 h-9 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all transform hover:scale-110 active:scale-95"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
