
import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Zap, 
  Clock, 
  Activity,
  ChevronRight,
  Sparkles,
  // Added missing imports
  CheckSquare,
  Wallet,
  Settings
} from 'lucide-react';
import { UnlockState } from '../types';

interface DashboardProps {
  unlockState: UnlockState;
  navigate: (path: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ unlockState, navigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back!</h1>
        <p className="text-slate-500 mt-1">Here's what's happening with your productivity.</p>
      </header>

      {/* Hero Unlock Status */}
      <div className={`relative overflow-hidden rounded-3xl p-8 border shadow-sm transition-all duration-500 ${unlockState.isUnlocked ? 'bg-gradient-to-br from-indigo-600 to-violet-700 border-indigo-400 text-white' : 'bg-white border-slate-200'}`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-2">
               {unlockState.isUnlocked ? 'Premium Unlocked' : 'Basic Tier'}
            </div>
            <h2 className={`text-2xl font-bold ${unlockState.isUnlocked ? 'text-white' : 'text-slate-900'}`}>
              {unlockState.isUnlocked ? 'Unlimited AI Powers Activated' : 'Upgrade to Unlimited AI'}
            </h2>
            <p className={`text-sm max-w-md ${unlockState.isUnlocked ? 'text-indigo-100' : 'text-slate-500'}`}>
              {unlockState.isUnlocked 
                ? 'Your 24-hour verification window is active. All tools are unlocked with zero usage limits.' 
                : 'Unlock 24 hours of free, unlimited usage of our entire AI suite by visiting our sponsor website.'}
            </p>
          </div>
          <button 
            onClick={() => navigate('/unlock')}
            className={`px-6 py-3 rounded-2xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center ${unlockState.isUnlocked ? 'bg-white text-indigo-600 hover:bg-slate-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
          >
            {unlockState.isUnlocked ? 'View Status' : 'Unlock Now'} <ChevronRight className="ml-2 w-4 h-4" />
          </button>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <Sparkles className="absolute bottom-4 right-12 w-24 h-24 text-white/5" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-2xl">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Income</p>
            <p className="text-2xl font-bold text-slate-900">$4,250</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-rose-50 rounded-2xl">
            <Activity className="w-6 h-6 text-rose-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Expenses</p>
            <p className="text-2xl font-bold text-slate-900">$1,890</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-2xl">
            {/* Fix: CheckSquare is now imported */}
            <CheckSquare className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tasks Done</p>
            <p className="text-2xl font-bold text-slate-900">12 / 18</p>
          </div>
        </div>
      </div>

      {/* Feature Grids */}
      <section>
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-indigo-500" /> Quick Tools
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button onClick={() => navigate('/ai-writer')} className="group flex flex-col items-start p-6 bg-white border border-slate-200 rounded-3xl hover:border-indigo-300 transition-all text-left">
            <div className="p-3 bg-violet-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-violet-600" />
            </div>
            <span className="font-bold text-slate-900">AI Writer</span>
            <span className="text-xs text-slate-500 mt-1">Social media posts</span>
          </button>
          <button onClick={() => navigate('/money')} className="group flex flex-col items-start p-6 bg-white border border-slate-200 rounded-3xl hover:border-indigo-300 transition-all text-left">
            <div className="p-3 bg-emerald-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
              {/* Fix: Wallet is now imported */}
              <Wallet className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="font-bold text-slate-900">Finance</span>
            <span className="text-xs text-slate-500 mt-1">Track spendings</span>
          </button>
          <button onClick={() => navigate('/ai-image')} className="group flex flex-col items-start p-6 bg-white border border-slate-200 rounded-3xl hover:border-indigo-300 transition-all text-left">
            <div className="p-3 bg-orange-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
            <span className="font-bold text-slate-900">AI Art</span>
            <span className="text-xs text-slate-500 mt-1">Image generation</span>
          </button>
          <button onClick={() => navigate('/toolkit')} className="group flex flex-col items-start p-6 bg-white border border-slate-200 rounded-3xl hover:border-indigo-300 transition-all text-left">
            <div className="p-3 bg-blue-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
              {/* Fix: Settings is now imported */}
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <span className="font-bold text-slate-900">Toolkit</span>
            <span className="text-xs text-slate-500 mt-1">Image utilities</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
