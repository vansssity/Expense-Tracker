import React from 'react';
import { Download, Trash2, LogOut } from 'lucide-react';

export default function Profile({ user, onLogout, onReset }) {
  const exportData = () => {
    const data = localStorage.getItem('transactions') || '[]';
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cashflow_backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white/5 border border-white/10 p-10 flex flex-col items-center text-center w-full max-w-sm mx-auto rounded-2xl backdrop-blur-xl">
      <div className="flex items-center justify-center w-24 h-24 rounded-full bg-indigo-500 font-bold text-4xl mb-4 shadow-lg shadow-indigo-500/20 text-white">
        {user ? user.name.charAt(0).toUpperCase() : 'V'}
      </div>
      <h2 className="text-2xl font-bold mb-1 text-slate-50">{user ? user.name : 'Guest User'}</h2>
      <p className="text-slate-400 mb-8">{user ? user.email : 'Cashflow Tracker Guest'}</p>

      <div className="flex flex-col w-full gap-4">
        <button 
          onClick={exportData}
          className="flex items-center justify-center gap-2 w-full p-4 rounded-xl bg-slate-800 font-semibold text-white hover:bg-slate-700 transition-colors"
        >
          <Download size={18} /> Export Data
        </button>
        {user && (
          <button 
            onClick={onLogout}
            className="flex items-center justify-center gap-2 w-full p-4 rounded-xl bg-slate-800 font-semibold text-white hover:bg-slate-700 transition-colors"
          >
            <LogOut size={18} /> Sign Out
          </button>
        )}
        <button 
          onClick={onReset}
          className="flex items-center justify-center gap-2 w-full p-4 rounded-xl bg-red-500/20 text-red-500 font-semibold hover:bg-red-500/30 transition-colors"
        >
          <Trash2 size={18} /> Reset Data
        </button>
      </div>
    </div>
  );
}
