
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { ArrowLeft, TrendingUp, Zap, Target, Clock, Star, ChevronRight, Award } from 'lucide-react';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface PerformancePageProps {
  onBack: () => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const PerformancePage: React.FC<PerformancePageProps> = ({ onBack, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  // Mock trend data for custom SVG chart
  const scoreTrend = [65, 72, 68, 85, 82, 94];
  const subjects = [
    { name: 'Engineering', score: 88, color: '#3B82F6' },
    { name: 'Physics', score: 92, color: '#10B981' },
    { name: 'Aptitude', score: 76, color: '#F59E0B' },
    { name: 'General Science', score: 64, color: '#8B5CF6' },
  ];

  return (
    <div className={`flex flex-col h-screen overflow-hidden transition-colors ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-6 mb-12">
            <button 
              onClick={onBack}
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all group ${
                isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white hover:border-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm'
              }`}
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div>
              <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Performance Analytics</h1>
              <p className={`${isDark ? 'text-gray-500' : 'text-slate-500'} text-sm font-medium`}>Detailed breakdown of your test history and growth metrics</p>
            </div>
          </div>

          {/* Top Performance Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <MetricTile label="Avg. Accuracy" value="92%" icon={<Target size={20} />} trend="+4.2%" color="blue" theme={theme} />
            <MetricTile label="Mastery Level" value="Advanced" icon={<Award size={20} />} sub="Top 10% globally" color="green" theme={theme} />
            <MetricTile label="Avg. Speed" value="1.2m" icon={<Clock size={20} />} sub="per question" color="purple" theme={theme} />
            <MetricTile label="Consistency" value="8.4" icon={<Zap size={20} />} trend="+0.5" color="yellow" theme={theme} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            {/* Score Trend Chart Card */}
            <div className={`border rounded-[32px] p-8 shadow-xl overflow-hidden relative group transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/20' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Score Performance</h3>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Test score trend over the last 6 months</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Mock Average</span>
                  </div>
                </div>
              </div>

              {/* Custom SVG Line Chart */}
              <div className="h-64 w-full relative">
                <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line key={i} x1="0" y1={i * 50} x2="600" y2={i * 50} stroke={isDark ? "#1E2530" : "#F1F5F9"} strokeWidth="1" />
                  ))}
                  
                  {/* Area Gradient Fill */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* The Line Path */}
                  <motion.path
                    d={scoreTrend.reduce((acc, score, i) => 
                      `${acc} ${i === 0 ? 'M' : 'L'} ${i * 120} ${200 - (score * 1.8)}`, ""
                    )}
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  
                  {/* The Area Path */}
                  <motion.path
                    d={`${scoreTrend.reduce((acc, score, i) => 
                      `${acc} ${i === 0 ? 'M' : 'L'} ${i * 120} ${200 - (score * 1.8)}`, ""
                    )} L 600 200 L 0 200 Z`}
                    fill="url(#chartGradient)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                  />

                  {/* Data Points */}
                  {scoreTrend.map((score, i) => (
                    <motion.circle
                      key={i}
                      cx={i * 120}
                      cy={200 - (score * 1.8)}
                      r="6"
                      fill={isDark ? "#0B0E14" : "#FFFFFF"}
                      stroke="#3B82F6"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.5 + (i * 0.1) }}
                    />
                  ))}
                </svg>
                
                {/* Labels */}
                <div className="flex justify-between mt-4">
                  {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m) => (
                    <span key={m} className={`text-[10px] font-bold tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-300'}`}>{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Subject Mastery List */}
            <div className={`border rounded-[32px] p-8 shadow-xl transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/20' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
              <h3 className={`text-xl font-bold mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>Subject Mastery</h3>
              <div className="space-y-8">
                {subjects.map((s, idx) => (
                  <div key={s.name}>
                    <div className="flex justify-between items-center mb-3">
                      <span className={`font-bold text-sm ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>{s.name}</span>
                      <span className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.score}%</span>
                    </div>
                    <div className={`h-2 w-full rounded-full overflow-hidden ${isDark ? 'bg-[#1E2530]' : 'bg-slate-100'}`}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${s.score}%` }}
                        transition={{ delay: idx * 0.15, duration: 1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <button className={`w-full mt-10 py-3 text-[10px] font-bold uppercase tracking-widest rounded-2xl border transition-all flex items-center justify-center gap-2 ${
                isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-gray-800' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-100 shadow-sm'
              }`}>
                Detailed Report <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InsightCard 
              type="strength" 
              title="Top Strength" 
              topic="Structural Mechanics" 
              desc="You have maintained a 95% accuracy rate in this topic over the last 4 tests."
              theme={theme}
            />
            <InsightCard 
              type="weakness" 
              title="Needs Improvement" 
              topic="Seismic Load Analysis" 
              desc="Average time spent per question is 2.5x higher than usual. Practice speed drills."
              theme={theme}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

const MetricTile: React.FC<{ label: string; value: string; icon: React.ReactNode; trend?: string; sub?: string; color: string, theme?: 'light' | 'dark' }> = ({ label, value, icon, trend, sub, color, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  const colors: Record<string, string> = {
    blue: 'bg-blue-600/10 text-blue-500 border-blue-500/20',
    green: 'bg-green-600/10 text-green-500 border-green-500/20',
    purple: 'bg-purple-600/10 text-purple-500 border-purple-500/20',
    yellow: 'bg-yellow-600/10 text-yellow-500 border-yellow-500/20',
  };

  return (
    <div className={`border rounded-3xl p-6 transition-all hover:border-white/10 ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors[color]}`}>
        {icon}
      </div>
      <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{label}</p>
      <div className="flex items-baseline gap-3">
        <h3 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</h3>
        {trend && (
          <span className="text-green-500 text-[10px] font-bold flex items-center gap-0.5">
            <TrendingUp size={10} /> {trend}
          </span>
        )}
      </div>
      {sub && <p className={`text-[10px] font-medium mt-1 uppercase tracking-tight ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>{sub}</p>}
    </div>
  );
};

const InsightCard: React.FC<{ type: 'strength' | 'weakness', title: string; topic: string; desc: string, theme?: 'light' | 'dark' }> = ({ type, title, topic, desc, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`border rounded-[32px] p-8 relative overflow-hidden group transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-1.5 h-6 rounded-full ${type === 'strength' ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <h4 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
        </div>
        <div className={`text-sm font-bold mb-3 ${type === 'strength' ? 'text-green-500' : 'text-red-500'}`}>
          {topic}
        </div>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
          {desc}
        </p>
      </div>
      <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-10 group-hover:opacity-20 transition-opacity ${type === 'strength' ? 'bg-green-500' : 'bg-red-500'}`}></div>
    </div>
  );
};

export default PerformancePage;
