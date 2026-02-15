
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Trash2, 
  Copy, 
  ArrowUpCircle, 
  ArrowDownCircle,
  TrendingUp,
  PieChart as PieChartIcon,
  Tag,
  Calendar,
  // Added missing imports
  Wallet,
  X
} from 'lucide-react';
import { Transaction, TransactionType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const MoneyTracker: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('cp_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState('General');
  const [note, setNote] = useState('');

  useEffect(() => {
    localStorage.setItem('cp_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      type,
      category,
      note,
      date: new Date().toISOString(),
      tags: []
    };

    setTransactions([newTx, ...transactions]);
    setShowAddModal(false);
    setAmount('');
    setNote('');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const chartData = [
    { name: 'Income', value: totalIncome },
    { name: 'Expense', value: totalExpense },
  ];

  const COLORS = ['#10b981', '#f43f5e'];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Money Tracker</h1>
          <p className="text-slate-500">Manage your finances and track growth.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl font-bold flex items-center justify-center transition-all shadow-lg shadow-indigo-100"
        >
          <Plus className="w-5 h-5 mr-2" /> Add Transaction
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Balance</p>
            <h3 className={`text-3xl font-black ${balance >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
              ${balance.toLocaleString()}
            </h3>
            <div className="mt-4 flex items-center text-xs font-medium text-emerald-500 bg-emerald-50 w-fit px-2 py-1 rounded-lg">
               <TrendingUp className="w-3 h-3 mr-1" /> +12% from last month
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
            <PieChartIcon className="w-24 h-24" />
          </div>
        </div>

        <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-3xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-200">
            <ArrowUpCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Total Income</p>
            <h3 className="text-2xl font-bold text-slate-900">${totalIncome.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-rose-50/50 border border-rose-100 p-6 rounded-3xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-rose-500 rounded-2xl shadow-lg shadow-rose-200">
            <ArrowDownCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-1">Total Expenses</p>
            <h3 className="text-2xl font-bold text-slate-900">${totalExpense.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="font-bold text-slate-800">Recent Transactions</h4>
            <div className="flex space-x-2">
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {transactions.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                <div className="bg-slate-50 p-4 rounded-full w-fit mx-auto mb-4">
                  {/* Fix: Wallet is now imported */}
                  <Wallet className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 font-medium">No transactions yet.</p>
                <p className="text-slate-400 text-sm">Add your first income or expense above.</p>
              </div>
            ) : (
              transactions.map(tx => (
                <div key={tx.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                      {tx.type === 'income' ? <TrendingUp className="w-5 h-5" /> : <ArrowDownCircle className="w-5 h-5" />}
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 capitalize">{tx.category}</h5>
                      <p className="text-xs text-slate-500 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" /> {new Date(tx.date).toLocaleDateString()} 
                        <span className="mx-2">•</span> 
                        <Tag className="w-3 h-3 mr-1" /> {tx.note || 'No note'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <p className={`font-black text-lg ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                    </p>
                    <button onClick={() => deleteTransaction(tx.id)} className="p-2 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Analytics Mini Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-fit space-y-6">
          <h4 className="font-bold text-slate-800">Visual Insights</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-bold text-slate-500">Income</span>
              </div>
              <p className="font-bold text-slate-900">{Math.round((totalIncome / (totalIncome + totalExpense || 1)) * 100)}%</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span className="text-xs font-bold text-slate-500">Expenses</span>
              </div>
              <p className="font-bold text-slate-900">{Math.round((totalExpense / (totalIncome + totalExpense || 1)) * 100)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">New Transaction</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-xl">
                {/* Fix: X is now imported */}
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <form onSubmit={addTransaction} className="space-y-6">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${type === 'income' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Income
                </button>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${type === 'expense' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Expense
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-3xl font-black text-slate-900 focus:ring-2 focus:ring-indigo-500 placeholder:text-slate-200"
                    placeholder="0.00"
                    autoFocus
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>General</option>
                    <option>Food</option>
                    <option>Transport</option>
                    <option>Entertainment</option>
                    <option>Salary</option>
                    <option>Freelance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date</label>
                  <input type="date" className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Note (Optional)</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500"
                  placeholder="Dinner with friends..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-200"
              >
                Add {type === 'income' ? 'Income' : 'Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoneyTracker;
