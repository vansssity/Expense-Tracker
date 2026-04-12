import { useState, useEffect } from 'react';
import { account, databases, DATABASE_ID, COLLECTION_ID, ID, Query } from './appwrite';
import Auth from './components/Auth';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Analytics from './components/Analytics';
import CategoryBreakdown from './components/CategoryBreakdown';
import Profile from './components/Profile';
import MobileNav from './components/MobileNav';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('recording'); // 'recording', 'analytics', 'history', 'profile'

  useEffect(() => {
    const checkSession = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
        // Sync with Cloud
        try {
          if (DATABASE_ID !== 'YOUR_DATABASE_ID') {
            const res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
                Query.equal('userId', currentUser.$id),
                Query.limit(5000)
            ]);
            const docs = res.documents.map(doc => ({...doc, id: doc.$id}));
            setTransactions(docs.sort((a,b) => new Date(b.date) - new Date(a.date)));
          } else {
            loadLocalData();
          }
        } catch (dbErr) {
          console.warn('Appwrite DB not accessible yet:', dbErr);
          loadLocalData();
        }
      } catch (err) {
        setUser(null);
        loadLocalData(); // Allow offline usage when not logged in
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  const loadLocalData = () => {
    const localData = localStorage.getItem('transactions');
    if (localData) {
      setTransactions(JSON.parse(localData).sort((a,b) => new Date(b.date) - new Date(a.date)));
    }
  };

  // Stats calculation
  const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = income - expense;
  
  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  const addTransaction = async (data) => {
    let newTx = { ...data };
    
    try {
      if (user && DATABASE_ID !== 'YOUR_DATABASE_ID') {
        const doc = await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
           amount: data.amount,
           category: data.category,
           date: data.date,
           description: data.description || '',
           type: data.type,
           userId: user.$id
        });
        newTx = { ...doc, id: doc.$id };
      } else {
        newTx.id = Math.random().toString(36).substr(2, 9);
      }
    } catch (err) {
      console.warn('Failed to save to cloud, falling back to local.', err);
      newTx.id = Math.random().toString(36).substr(2, 9);
    }

    const newTransactions = [newTx, ...transactions].sort((a,b) => new Date(b.date) - new Date(a.date));
    setTransactions(newTransactions);
    localStorage.setItem('transactions', JSON.stringify(newTransactions));
  };

  const deleteTransaction = async (id) => {
    try {
      if (user && DATABASE_ID !== 'YOUR_DATABASE_ID') {
        await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, id);
      }
    } catch (err) {
      console.warn('Failed to delete from cloud, continuing locally.', err);
    }
    const updated = transactions.filter(t => t.id !== id && t.$id !== id);
    setTransactions(updated);
    localStorage.setItem('transactions', JSON.stringify(updated));
  };

  const resetData = () => {
    if (window.confirm("Are you sure you want to reset all data and clear your transaction history?")) {
      setTransactions([]);
      localStorage.removeItem('transactions');
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-50">Loading App...</div>;
  }

  if (!user && DATABASE_ID !== 'YOUR_DATABASE_ID') {
    // If DB is configured, we can show auth. Otherwise skip auth because they can't log in anyway.
    return <Auth onLogin={setUser} />;
  }

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
      setUser(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto md:p-6 pb-24 md:pb-6 flex flex-col gap-6">
      <Header />
      
      {/* Mobile Top Header - only visible on mobile (mirrors original logic) */}
      <div className="md:hidden flex items-center gap-3 p-4 border-b border-white/5 font-bold text-lg text-slate-50 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-40">
        <img src="/wallet_app_logo.png" alt="app logo" className="h-8 w-8 rounded-md" />
        <span>Cashflow tracker</span>
      </div>

      {/* Main Container */}
      <main className="flex flex-col gap-6 px-4 md:px-0">
        
        {/* Tab 1: Recording - Visible on Desktop, or when Mobile Tab = 'recording' */}
        <div className={`flex-col gap-6 w-full ${activeTab === 'recording' ? 'flex animate-in fade-in slide-in-from-bottom-2 duration-300' : 'hidden md:flex'}`}>
          <SummaryCards income={income} expense={expense} balance={balance} />
          
          <div className="md:hidden">
            <TransactionForm onAdd={addTransaction} />
          </div>
        </div>

        {/* Tab 2: Analytics - Visible on Desktop, or when Mobile Tab = 'analytics' */}
        <div className={`flex-col gap-6 w-full ${activeTab === 'analytics' ? 'flex animate-in fade-in slide-in-from-bottom-2 duration-300' : 'hidden md:flex'}`}>
          <Analytics transactions={transactions} income={income} expense={expense} />
        </div>

        {/* Desktop Lower Grid - Form + Category + List */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div className="col-span-1 h-full">
             <TransactionForm onAdd={addTransaction} />
           </div>
           <div className="col-span-1 h-[600px]">
             <CategoryBreakdown expenses={expenseTransactions} totalExpense={expense} />
           </div>
           <div className="col-span-1 h-[600px]">
             <TransactionList transactions={transactions} onDelete={deleteTransaction} />
           </div>
        </div>

        {/* Tab 3: History (Mobile Only View) */}
        <div className={`md:hidden flex-col gap-6 w-full ${activeTab === 'history' ? 'flex animate-in fade-in slide-in-from-bottom-2 duration-300' : 'hidden'}`}>
           <CategoryBreakdown expenses={expenseTransactions} totalExpense={expense} />
           <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>

        {/* Tab 4: Profile (Mobile Only View) */}
        <div className={`md:hidden flex-col gap-6 w-full ${activeTab === 'profile' ? 'flex animate-in fade-in slide-in-from-bottom-2 duration-300' : 'hidden'}`}>
           <Profile user={user} onLogout={handleLogout} onReset={resetData} />
        </div>

      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
