import React from 'react';
import { PlusCircle, PieChart, List, User } from 'lucide-react';

export default function MobileNav({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'recording', label: 'Record', icon: PlusCircle },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'history', label: 'History', icon: List },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 z-50 flex justify-around pb-safe pt-2 px-2 shadow-[0_-4px_30px_rgba(0,0,0,0.5)]">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 p-2 flex-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Icon size={22} className={`transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`} />
            <span className="text-[10px] sm:text-xs font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
