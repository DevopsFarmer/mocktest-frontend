
import React, { useState } from 'react';
import { motion as motionBase } from 'framer-motion';
import { 
  ArrowLeft, 
  RotateCcw, 
  Target, 
  Clock, 
  Trophy, 
  HelpCircle,
  Layout,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { USER_PROFILE } from '../constants';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface TestAnalysisPageProps {
  testTitle: string;
  onBack: () => void;
  onRetake: () => void;
  onNavigate?: (id: string) => void;
  theme?: 'light' | 'dark';
}

const TestAnalysisPage: React.FC<TestAnalysisPageProps> = ({ testTitle, onBack, onRetake, onNavigate, theme = 'dark' }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'correct' | 'incorrect'>('all');
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden font-sans transition-colors duration-300 ${
      isDark ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900'
    }`}>
      {/* Header */}
      <nav className={`h-16 sm:h-20 border-b flex items-center justify-between px-4 sm:px-10 flex-shrink-0 z-30 transition-colors ${
        isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-400 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
            }`}
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
              <Layout size={16} fill="white" />
            </div>
            <h2 className={`font-bold text-sm truncate max-w-[120px] sm:max-w-none transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Analysis: {testTitle}</h2>
          </div>
        </div>
        <div className={`w-9 h-9 rounded-full border-2 overflow-hidden transition-colors ${isDark ? 'border-gray-700' : 'border-slate-200'}`}>
          <img src={USER_PROFILE.avatar} alt="User" className="w-full h-full object-cover" />
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className={`text-3xl sm:text-4xl font-black mb-2 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{testTitle} Results</h1>
              <p className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Attempt completed successfully • Oct 24, 2023</p>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <button onClick={onRetake} className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 active:scale-95 transition-all">
                <RotateCcw size={16} /> Retake Test
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <KPICard label="Score" value="168/200" delta="+12%" isPositive icon={<Trophy size={16} />} theme={theme} />
            <KPICard label="Accuracy" value="84%" delta="+5%" isPositive icon={<Target size={16} />} theme={theme} />
            <KPICard label="Speed" value="45m" delta="Fast" isPositive icon={<Clock size={16} />} theme={theme} />
          </div>

          <div className="mb-12">
            <div className={`border rounded-[40px] p-8 sm:p-10 flex flex-col items-center transition-colors ${
              isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/40' : 'bg-white border-slate-200 shadow-slate-200/40'
            }`}>
              <h3 className={`text-xl font-bold mb-10 self-start transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Response Split</h3>
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-10">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 192 192">
                  <circle cx="96" cy="96" r="80" stroke={isDark ? "#1E2530" : "#F1F5F9"} strokeWidth="16" fill="transparent" />
                  <circle cx="96" cy="96" r="80" stroke="#2563EB" strokeWidth="16" fill="transparent" strokeDasharray="351 502" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-4xl font-black transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>168</span>
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-1">Correct</span>
                </div>
              </div>
              <div className="w-full max-w-md space-y-4">
                <DistributionLegend color="bg-blue-600" label="Correct Questions" value="140" theme={theme} />
                <DistributionLegend color="bg-red-500" label="Incorrect Questions" value="30" theme={theme} />
                <DistributionLegend color="bg-gray-400" label="Unattempted" value="30" theme={theme} />
              </div>
            </div>
          </div>

          <section className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
              <h2 className={`text-2xl sm:text-3xl font-black transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Detailed Review</h2>
              <div className={`flex items-center border p-1 rounded-2xl overflow-hidden transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-slate-50 border-slate-200'
              }`}>
                <FilterTab label="All" active={activeFilter === 'all'} onClick={() => setActiveFilter('all')} theme={theme} />
                <FilterTab label="Correct" active={activeFilter === 'correct'} onClick={() => setActiveFilter('correct')} theme={theme} />
                <FilterTab label="Wrong" active={activeFilter === 'incorrect'} onClick={() => setActiveFilter('incorrect')} theme={theme} />
              </div>
            </div>

            <div className="space-y-8">
              <ReviewCard 
                id={42} topic="Calculus" status="incorrect" 
                text="What is the value of the integral ∫(x² + 2x + 1) dx from 0 to 1?"
                userAns="1.5" correctAns="2.333..." 
                theme={theme}
              />
              <ReviewCard 
                id={15} topic="Algebra" status="correct" 
                text="Determine the roots of the quadratic equation 2x² - 5x + 3 = 0."
                userAns="1, 1.5" correctAns="1, 1.5" 
                theme={theme}
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const KPICard: React.FC<{ label: string, value: string, delta: string, isPositive: boolean, icon: any, theme: string }> = ({ label, value, delta, isPositive, icon, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`border rounded-[28px] p-8 transition-colors ${
      isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/10' : 'bg-white border-slate-200 shadow-sm'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{label}</span>
        <div className="text-blue-500">{icon}</div>
      </div>
      <h3 className={`text-2xl font-black mb-2 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{value}</h3>
      <div className={`text-[10px] font-bold flex items-center gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {delta}
      </div>
    </div>
  );
};

const DistributionLegend: React.FC<{ color: string, label: string, value: string, theme: string }> = ({ color, label, value, theme }) => (
  <div className="flex items-center justify-between text-xs font-bold">
    <div className="flex items-center gap-3">
      <div className={`w-3 h-3 rounded-full ${color} shadow-sm`} />
      <span className={theme === 'dark' ? 'text-gray-500' : 'text-slate-500'}>{label}</span>
    </div>
    <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>{value}</span>
  </div>
);

const ReviewCard: React.FC<{ id: number, topic: string, status: string, text: string, userAns: string, correctAns: string, theme: string }> = ({ id, topic, status, text, userAns, correctAns, theme }) => {
  const isDark = theme === 'dark';
  const isCorrect = status === 'correct';
  return (
    <div className={`border rounded-[32px] p-8 sm:p-10 transition-colors ${
      isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
    }`}>
      <div className="flex items-center gap-4 mb-8">
        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
          isCorrect ? 'bg-green-500/10 text-green-600 border border-green-500/20' : 'bg-red-500/10 text-red-600 border border-red-500/20'
        }`}>{status}</span>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Question {id} • {topic}</span>
      </div>
      <p className={`text-lg sm:text-2xl font-bold mb-10 leading-relaxed transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{text}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
         <div className={`p-6 rounded-2xl border transition-colors flex flex-col gap-1 ${
           isCorrect 
            ? isDark ? 'bg-green-500/5 border-green-500/30' : 'bg-green-50/50 border-green-200'
            : isDark ? 'bg-red-500/5 border-red-500/30' : 'bg-red-50/50 border-red-200'
         }`}>
           <span className={`text-[9px] font-black uppercase tracking-widest ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>Your Response</span>
           <span className={`text-base font-bold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>{userAns}</span>
         </div>
         {!isCorrect && (
           <div className={`p-6 rounded-2xl border transition-colors flex flex-col gap-1 ${
             isDark ? 'bg-green-500/5 border-green-500/30' : 'bg-green-50/50 border-green-200'
           }`}>
             <span className="text-[9px] font-black uppercase tracking-widest text-green-600">Correct Solution</span>
             <span className={`text-base font-bold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>{correctAns}</span>
           </div>
         )}
      </div>
      <div className={`p-8 rounded-3xl transition-colors ${
        isDark ? 'bg-[#0B0E14] border border-[#1E2530]' : 'bg-slate-50 border border-slate-100'
      }`}>
        <h4 className="text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2">
          <HelpCircle size={14} /> Comprehensive Explanation
        </h4>
        <p className={`text-sm sm:text-base leading-relaxed font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
          The integral follows the power rule. By expanding (x+1)² and integrating each term independently, we evaluate at the upper bound (1) and subtract the evaluation at the lower bound (0). This results in a final value of 2⅓.
        </p>
      </div>
    </div>
  );
};

const FilterTab: React.FC<{ label: string, active: boolean, onClick: () => void, theme: string }> = ({ label, active, onClick, theme }) => {
  const isDark = theme === 'dark';
  return (
    <button onClick={onClick} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
      active 
        ? isDark ? 'bg-[#1A212E] text-white' : 'bg-white text-blue-600 shadow-md'
        : isDark ? 'text-gray-500 hover:text-gray-300' : 'text-slate-400 hover:text-slate-600'
    }`}>
      {label}
    </button>
  );
};

export default TestAnalysisPage;
