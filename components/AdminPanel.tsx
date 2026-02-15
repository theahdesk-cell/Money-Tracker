
import React from 'react';
import { 
  Users, 
  BarChart2, 
  ShieldAlert, 
  Globe, 
  Activity, 
  Settings, 
  Database,
  Search,
  CheckCircle,
  XCircle,
  MoreVertical
} from 'lucide-react';
import { AppConfig } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminPanelProps {
  config: AppConfig;
  setConfig: React.Dispatch<React.SetStateAction<AppConfig>>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ config, setConfig }) => {
  const statsData = [
    { name: 'Mon', active: 120, unlocks: 45 },
    { name: 'Tue', active: 230, unlocks: 80 },
    { name: 'Wed', active: 180, unlocks: 65 },
    { name: 'Thu', active: 280, unlocks: 110 },
    { name: 'Fri', active: 390, unlocks: 160 },
    { name: 'Sat', active: 450, unlocks: 200 },
    { name: 'Sun', active: 520, unlocks: 250 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Console</h1>
          <p className="text-slate-500">System overview and control center.</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold flex items-center border border-green-100">
            <Activity className="w-3 h-3 mr-1" /> All Systems Nominal
          </div>
        </div>
      </header>

      {/* High Level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '14,250', icon: Users, color: 'indigo' },
          { label: 'Active Unlocks', value: '842', icon: ShieldAlert, color: 'rose' },
          { label: 'Site Referrals', value: '2,890', icon: Globe, color: 'blue' },
          { label: 'AI Usage (Avg)', value: '1.2M', icon: Database, color: 'emerald' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className={`p-3 bg-${stat.color}-50 rounded-2xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-800 flex items-center">
              <BarChart2 className="w-5 h-5 mr-2 text-indigo-500" /> Usage Analytics
            </h3>
            <div className="flex bg-slate-100 p-1 rounded-lg text-[10px] font-bold">
              <button className="px-3 py-1 bg-white rounded-md shadow-sm text-indigo-600">Daily</button>
              <button className="px-3 py-1 text-slate-500">Weekly</button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statsData}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip />
                <Area type="monotone" dataKey="active" stroke="#4f46e5" fillOpacity={1} fill="url(#colorActive)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-black text-slate-800 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-indigo-500" /> Unlock Settings
          </h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex justify-between">
                Unlock Duration <span>{config.unlockDurationHours}h</span>
              </label>
              <input 
                type="range" min="1" max="48" 
                value={config.unlockDurationHours}
                onChange={(e) => setConfig({...config, unlockDurationHours: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase flex justify-between">
                Min. Visit Time <span>{config.minWebsiteVisitSeconds}s</span>
              </label>
              <input 
                type="range" min="0" max="60" 
                value={config.minWebsiteVisitSeconds}
                onChange={(e) => setConfig({...config, minWebsiteVisitSeconds: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <div className="space-y-0.5">
                  <p className="text-sm font-bold text-slate-800">Global Unlimited</p>
                  <p className="text-[10px] text-slate-400">Bypass verification for everyone</p>
               </div>
               <button 
                onClick={() => setConfig({...config, unlimitedMode: !config.unlimitedMode})}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${config.unlimitedMode ? 'bg-indigo-600' : 'bg-slate-200'}`}
               >
                 <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${config.unlimitedMode ? 'translate-x-6' : 'translate-x-1'}`} />
               </button>
            </div>
            <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
               Save System Config
            </button>
          </div>
        </div>
      </div>

      {/* User Management Table */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-black text-slate-800">Recent User Activity</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search user ID or IP..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-64"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">User / Device ID</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Unlock</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { id: 'usr_812x7...', status: 'premium', date: '2 mins ago', ip: '192.168.1.1' },
                { id: 'usr_245v2...', status: 'free', date: '5 hours ago', ip: '102.34.12.91' },
                { id: 'usr_901l1...', status: 'premium', date: 'Yesterday', ip: '82.112.90.3' },
                { id: 'usr_111z3...', status: 'flagged', date: '12 mins ago', ip: '45.1.22.88' },
              ].map((user, i) => (
                <tr key={i} className="text-sm text-slate-600 hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono font-medium">{user.id}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      user.status === 'premium' ? 'bg-green-100 text-green-700' : 
                      user.status === 'flagged' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {user.status === 'flagged' ? <XCircle className="w-2.5 h-2.5 mr-1" /> : <CheckCircle className="w-2.5 h-2.5 mr-1" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{user.date}</td>
                  <td className="px-6 py-4 font-mono text-slate-400">{user.ip}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50/30 border-t border-slate-50 text-center">
           <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View Full User Database</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
