
import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Wallet, 
  CheckSquare, 
  PenTool, 
  Image as ImageIcon, 
  MessageSquare, 
  Settings, 
  Lock, 
  ShieldCheck, 
  Menu, 
  X,
  CreditCard,
  ChevronRight
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import MoneyTracker from './components/MoneyTracker';
import TodoManager from './components/TodoManager';
import AIWriter from './components/AIWriter';
import AIImageGen from './components/AIImageGen';
import AIChat from './components/AIChat';
import ImageToolkit from './components/ImageToolkit';
import AdminPanel from './components/AdminPanel';
import UnlockScreen from './components/UnlockScreen';

import { UnlockState, AppTab, AppConfig } from './types';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [unlockState, setUnlockState] = useState<UnlockState>(() => {
    const saved = localStorage.getItem('cp_unlock_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      const isExpired = parsed.expiresAt ? new Date().getTime() > new Date(parsed.expiresAt).getTime() : true;
      return isExpired ? { isUnlocked: false, expiresAt: null, lastUnlockDate: parsed.lastUnlockDate } : parsed;
    }
    return { isUnlocked: false, expiresAt: null, lastUnlockDate: null };
  });

  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('cp_config');
    return saved ? JSON.parse(saved) : {
      unlockDurationHours: 24,
      minWebsiteVisitSeconds: 10,
      unlimitedMode: false
    };
  });

  useEffect(() => {
    localStorage.setItem('cp_unlock_state', JSON.stringify(unlockState));
  }, [unlockState]);

  useEffect(() => {
    localStorage.setItem('cp_config', JSON.stringify(config));
  }, [config]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'money', label: 'Money Tracker', icon: Wallet, path: '/money' },
    { id: 'todo', label: 'To-Do List', icon: CheckSquare, path: '/todo' },
    { id: 'ai-writer', label: 'AI Writer', icon: PenTool, path: '/ai-writer' },
    { id: 'ai-image', label: 'AI Image', icon: ImageIcon, path: '/ai-image' },
    { id: 'ai-chat', label: 'AI Chat', icon: MessageSquare, path: '/ai-chat' },
    { id: 'toolkit', label: 'Image Tools', icon: Settings, path: '/toolkit' },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, path: '/admin' },
  ];

  const currentPath = location.pathname;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">CorePrompt</span>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-slate-100 rounded-md">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path);
                    setIsSidebarOpen(false);
                  }}
                  className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-500'
                  }`}
                >
                  <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <div className={`p-4 rounded-2xl border transition-all duration-300 ${unlockState.isUnlocked ? 'bg-green-50 border-green-100' : 'bg-orange-50 border-orange-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold uppercase tracking-wider ${unlockState.isUnlocked ? 'text-green-600' : 'text-orange-600'}`}>
                  {unlockState.isUnlocked ? 'Premium Active' : 'Free Mode'}
                </span>
                {unlockState.isUnlocked ? <ShieldCheck className="w-4 h-4 text-green-600" /> : <Lock className="w-4 h-4 text-orange-600" />}
              </div>
              <p className="text-[11px] text-slate-500 mb-3 leading-tight">
                {unlockState.isUnlocked 
                  ? `Access expires: ${new Date(unlockState.expiresAt!).toLocaleTimeString()}`
                  : 'Unlock 24h unlimited AI access for free.'}
              </p>
              {!unlockState.isUnlocked && (
                <button 
                  onClick={() => navigate('/unlock')}
                  className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center"
                >
                  Unlock Now <ChevronRight className="ml-1 w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header - Mobile */}
        <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shadow-sm z-10">
          <button onClick={toggleSidebar} className="p-2 hover:bg-slate-100 rounded-lg">
            <Menu className="w-6 h-6 text-slate-600" />
          </button>
          <span className="text-lg font-bold text-slate-900">CorePrompt</span>
          <button 
            onClick={() => navigate('/unlock')}
            className={`p-2 rounded-lg transition-colors ${unlockState.isUnlocked ? 'bg-green-100' : 'bg-orange-100'}`}
          >
            {unlockState.isUnlocked ? <ShieldCheck className="w-5 h-5 text-green-600" /> : <Lock className="w-5 h-5 text-orange-600" />}
          </button>
        </header>

        {/* Dynamic Route Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard unlockState={unlockState} navigate={navigate} />} />
            <Route path="/money" element={<MoneyTracker />} />
            <Route path="/todo" element={<TodoManager />} />
            <Route path="/ai-writer" element={<AIWriter isUnlocked={unlockState.isUnlocked} />} />
            <Route path="/ai-image" element={<AIImageGen isUnlocked={unlockState.isUnlocked} />} />
            <Route path="/ai-chat" element={<AIChat isUnlocked={unlockState.isUnlocked} />} />
            <Route path="/toolkit" element={<ImageToolkit isUnlocked={unlockState.isUnlocked} />} />
            <Route path="/admin" element={<AdminPanel config={config} setConfig={setConfig} />} />
            <Route path="/unlock" element={<UnlockScreen config={config} setUnlockState={setUnlockState} />} />
          </Routes>
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="lg:hidden flex justify-around items-center h-16 bg-white border-t border-slate-200 px-2 pb-safe">
            <button onClick={() => navigate('/')} className={`p-2 flex flex-col items-center ${currentPath === '/' ? 'text-indigo-600' : 'text-slate-400'}`}>
                <LayoutDashboard className="w-6 h-6" />
                <span className="text-[10px] mt-1 font-medium">Home</span>
            </button>
            <button onClick={() => navigate('/money')} className={`p-2 flex flex-col items-center ${currentPath === '/money' ? 'text-indigo-600' : 'text-slate-400'}`}>
                <Wallet className="w-6 h-6" />
                <span className="text-[10px] mt-1 font-medium">Money</span>
            </button>
            <button onClick={() => navigate('/ai-chat')} className={`p-2 flex flex-col items-center ${currentPath === '/ai-chat' ? 'text-indigo-600' : 'text-slate-400'}`}>
                <div className="bg-indigo-600 rounded-full p-2 -mt-8 shadow-lg shadow-indigo-200 border-4 border-white">
                    <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <span className="text-[10px] mt-1 font-medium text-indigo-600">AI Chat</span>
            </button>
            <button onClick={() => navigate('/todo')} className={`p-2 flex flex-col items-center ${currentPath === '/todo' ? 'text-indigo-600' : 'text-slate-400'}`}>
                <CheckSquare className="w-6 h-6" />
                <span className="text-[10px] mt-1 font-medium">To-Do</span>
            </button>
            <button onClick={() => navigate('/toolkit')} className={`p-2 flex flex-col items-center ${currentPath === '/toolkit' ? 'text-indigo-600' : 'text-slate-400'}`}>
                <Settings className="w-6 h-6" />
                <span className="text-[10px] mt-1 font-medium">Tools</span>
            </button>
        </nav>
      </main>
    </div>
  );
};

export default App;
