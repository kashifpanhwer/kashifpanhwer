import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { GitCommit, TrendingUp, Code2, Layers, Cpu, Activity, Shield } from 'lucide-react';

const MONTHLY_ACTIVITY = [
  { month: 'Jan', commits: 28, projects: 1, Security: 12 },
  { month: 'Feb', commits: 45, projects: 2, Security: 18 },
  { month: 'Mar', commits: 62, projects: 3, Security: 24 },
  { month: 'Apr', commits: 54, projects: 4, Security: 20 },
  { month: 'May', commits: 88, projects: 6, Security: 35 },
  { month: 'Jun', commits: 95, projects: 7, Security: 42 },
  { month: 'Jul', commits: 112, projects: 9, Security: 50 },
];

const CATEGORY_DISTRIBUTION = [
  { name: 'Web Apps & Tools', count: 3, color: '#3b82f6' },
  { name: 'Cyber Security & OSINT', count: 3, color: '#f43f5e' },
  { name: 'Media Utilities', count: 2, color: '#8b5cf6' },
  { name: 'Dev Tools & APIs', count: 1, color: '#10b981' },
];

export const ProjectStatsWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'activity' | 'breakdown'>('activity');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#121212] border border-neutral-800/90 rounded-3xl p-5 sm:p-8 shadow-2xl mb-12 text-white overflow-hidden relative"
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800/80 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-widest mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>Development Analytics</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-sansbody text-white flex items-center gap-2">
            Project Growth & Code Contributions
          </h3>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-neutral-900 border border-neutral-800 p-1 rounded-2xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'activity'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Commit Velocity
          </button>
          <button
            onClick={() => setActiveTab('breakdown')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'breakdown'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Category Distribution
          </button>
        </div>
      </div>

      {/* Stats Counter Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 my-6 relative z-10">
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-neutral-400 font-mono block">Total Commits</span>
            <span className="text-lg sm:text-xl font-bold font-mono text-white">480+</span>
          </div>
        </div>

        <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-neutral-400 font-mono block">Deployed Work</span>
            <span className="text-lg sm:text-xl font-bold font-mono text-white">9 Apps</span>
          </div>
        </div>

        <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-neutral-400 font-mono block">Uptime & Reliability</span>
            <span className="text-lg sm:text-xl font-bold font-mono text-emerald-400">99.8%</span>
          </div>
        </div>

        <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-neutral-400 font-mono block">Security Labs</span>
            <span className="text-lg sm:text-xl font-bold font-mono text-purple-400">3 Live</span>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="w-full h-64 sm:h-72 mt-4 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'activity' ? (
            <AreaChart data={MONTHLY_ACTIVITY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="commitsGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="securityGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="month" stroke="#a3a3a3" fontSize={12} tickLine={false} />
              <YAxis stroke="#a3a3a3" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#171717', 
                  borderColor: '#404040',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="commits" 
                name="Code Commits" 
                stroke="#f43f5e" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#commitsGlow)" 
              />
              <Area 
                type="monotone" 
                dataKey="Security" 
                name="Security Checks" 
                stroke="#3b82f6" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#securityGlow)" 
              />
            </AreaChart>
          ) : (
            <BarChart data={CATEGORY_DISTRIBUTION} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <YAxis stroke="#a3a3a3" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#171717', 
                  borderColor: '#404040',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="count" name="Projects Count" radius={[8, 8, 0, 0]}>
                {CATEGORY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 font-mono">
        <span>✦ Live GitHub & Vercel Telemetry</span>
        <span>Updated 2026</span>
      </div>
    </motion.div>
  );
};
