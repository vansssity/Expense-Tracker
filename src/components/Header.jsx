export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 rounded-2xl bg-black/50 border border-white/10 hidden md:flex">
      <div className="flex items-center gap-3 text-xl font-bold text-slate-50">
        <img src="/wallet_app_logo.png" alt="app logo" className="h-8 w-8 object-contain rounded-md" />
        <span>Cashflow tracker</span>
      </div>
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 font-semibold cursor-pointer hover:scale-105 transition-transform">
        V
      </div>
    </header>
  );
}
