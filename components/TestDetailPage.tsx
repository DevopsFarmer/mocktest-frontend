
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  FileText, 
  Award, 
  CheckCircle2, 
  Info, 
  ChevronRight,
  Layout,
  Play
} from 'lucide-react';
import { TestItem } from '../types';
import { USER_PROFILE } from '../constants';

interface TestDetailPageProps {
  test: TestItem;
  onBack: () => void;
  onStart: (title: string) => void;
  onNavigate?: (id: string) => void;
  theme?: 'light' | 'dark';
}

const TestDetailPage: React.FC<TestDetailPageProps> = ({ test, onBack, onStart, onNavigate, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden font-sans transition-colors duration-300 ${
      isDark ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900'
    }`}>
      {/* Navbar */}
      <nav className={`h-16 sm:h-20 border-b flex items-center justify-between px-4 sm:px-10 flex-shrink-0 z-30 transition-colors ${
        isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-4 sm:gap-12">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              <Layout size={20} fill="white" />
            </div>
            <span className={`font-bold text-xl tracking-tight hidden sm:block ${isDark ? 'text-white' : 'text-slate-900'}`}>MockMaster</span>
          </div>
          <div className={`hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-400'}`}>
            <button onClick={() => onNavigate?.('browse')} className="hover:text-blue-500 transition-colors">Explore</button>
            <button onClick={() => onNavigate?.('my-tests')} className="hover:text-blue-500 transition-colors">My Tests</button>
            <button onClick={() => onNavigate?.('performance')} className="hover:text-blue-500 transition-colors">Analytics</button>
          </div>
        </div>

        <div className="flex-1"></div>

        <div className="flex items-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-blue-600/10">
            Pro Member
          </button>
          <div className={`w-9 h-9 rounded-full border-2 overflow-hidden cursor-pointer transition-colors ${isDark ? 'border-gray-700' : 'border-slate-200 hover:border-blue-600'}`} onClick={() => onNavigate?.('profile')}>
            <img src={USER_PROFILE.avatar} alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-12 custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          {/* Header & Back Button */}
          <div className="flex items-center gap-6 mb-8">
            <button 
              onClick={onBack}
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all group ${
                isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white hover:border-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm'
              }`}
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
              <span className="cursor-pointer hover:text-blue-500" onClick={() => onNavigate?.('browse')}>Explore</span>
              <ChevronRight size={10} />
              <span className="cursor-pointer hover:text-blue-500">{test.category}</span>
              <ChevronRight size={10} />
              <span className="text-blue-600">{test.title}</span>
            </div>
          </div>

          {/* Page Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Content Column */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Hero Section */}
              <div className={`border rounded-[40px] p-8 sm:p-12 relative overflow-hidden transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/40' : 'bg-white border-slate-200 shadow-slate-200/40'
              }`}>
                <div className="relative z-10">
                  <div className="flex items-center gap-6 mb-8">
                    <span className="bg-blue-600/10 text-blue-500 text-[10px] font-black tracking-[0.2em] px-4 py-1.5 rounded-full border border-blue-500/20 uppercase">
                      {test.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-yellow-500 font-bold text-xs">
                      <Star size={16} fill="currentColor" />
                      {test.rating} <span className={`font-medium ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>(2.4k Reviews)</span>
                    </div>
                  </div>

                  <h1 className={`text-4xl sm:text-6xl font-black mb-8 tracking-tight leading-tight transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{test.title}</h1>
                  <p className={`text-lg sm:text-xl leading-relaxed mb-12 max-w-2xl font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                    Prepare with the highest accuracy full-length mock tests. This simulation is engineered to match the actual exam difficulty, pattern, and timing constraints.
                  </p>

                  <div className="flex flex-wrap gap-4 sm:gap-8">
                    <StatItem icon={<Clock size={20} />} label="Duration" value={`${test.duration} Mins`} theme={theme} />
                    <StatItem icon={<FileText size={20} />} label="Questions" value={`${test.questions} Qs`} theme={theme} />
                    <StatItem icon={<Award size={20} />} label="Total Marks" value="300 Pts" theme={theme} />
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              </div>

              {/* Syllabus Section */}
              <div className={`border rounded-[40px] p-8 sm:p-12 transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500">
                    <Layout size={20} />
                  </div>
                  <h3 className={`text-xl font-black uppercase tracking-widest transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Module Syllabus</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <SyllabusSubject name="PHYSICS" topics={['Mechanics', 'Thermodynamics', 'Electrostatics', 'Optics']} theme={theme} />
                  <SyllabusSubject name="CHEMISTRY" topics={['Organic Chemistry', 'Chemical Bonding', 'Atomic Structure', 'Acids & Bases']} theme={theme} />
                  <SyllabusSubject name="MATHEMATICS" topics={['Calculus', 'Algebra', 'Coordinate Geometry', 'Trigonometry']} theme={theme} />
                </div>
              </div>

              {/* Instructions Section */}
              <div className={`border rounded-[40px] p-8 sm:p-12 transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500">
                    <Info size={20} />
                  </div>
                  <h3 className={`text-xl font-black uppercase tracking-widest transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Critical Instructions</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className={`border rounded-3xl p-8 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'}`}>
                    <h4 className={`font-black text-xs uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Marking Policy</h4>
                    <ul className="space-y-4">
                      <PolicyItem label="Correct Answer" value="+4 Marks" color="text-green-500" />
                      <PolicyItem label="Incorrect Answer" value="-1 Mark" color="text-red-500" />
                      <PolicyItem label="Unattempted" value="0 Marks" color="text-gray-500" />
                    </ul>
                  </div>

                  <div className={`border rounded-3xl p-8 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'}`}>
                    <h4 className={`font-black text-xs uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Permitted Tools</h4>
                    <ul className="space-y-4">
                      <ToolItem text="Scientific Calculator [Digital]" />
                      <ToolItem text="Virtual Scratchpad" />
                      <ToolItem text="Reference Constants Sheet" />
                    </ul>
                  </div>
                </div>

                <div className="space-y-5">
                  <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Important Guidelines:</h4>
                  {[
                    "Maintain a stable connection; intermittent drops > 5 mins auto-submit.",
                    "Tab switching is strictly monitored and flagged for review.",
                    "Ensure your camera is enabled for proctored sessions if required.",
                    "Final scores are available immediately after review."
                  ].map((guide, i) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <span className="text-xs font-black text-blue-600 mt-0.5">{i + 1}.</span>
                      <p className={`text-sm leading-relaxed font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>{guide}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar Column */}
            <div className="space-y-8">
              
              {/* Start Exam Card */}
              <div className={`border rounded-[40px] p-8 sm:p-10 shadow-2xl transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}>
                <button 
                  onClick={() => onStart(test.title)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[22px] flex items-center justify-center gap-4 shadow-xl shadow-blue-600/30 transition-all group active:scale-95"
                >
                  <Play size={24} fill="white" className="group-hover:scale-110 transition-transform" />
                  START TEST
                </button>
                <div className="text-center mt-8">
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-8 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Session access enabled</p>
                  
                  <div className={`border rounded-2xl p-5 flex items-center gap-4 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-blue-50 border-blue-100'}`}>
                    <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                    <span className={`text-[10px] font-black uppercase tracking-widest text-left leading-relaxed ${isDark ? 'text-gray-400' : 'text-blue-700'}`}>Performance analytics generated upon completion</span>
                  </div>
                </div>
              </div>

              {/* Previous Best Card */}
              <div className={`border rounded-[40px] p-8 sm:p-10 transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-9 h-9 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500">
                    <Award size={20} />
                  </div>
                  <h3 className={`font-black uppercase tracking-widest text-xs transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Previous Peak</h3>
                </div>

                <div className={`border rounded-3xl p-6 mb-6 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'}`}>
                   <div className="flex items-end justify-between mb-2">
                     <div>
                       <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>High Score</p>
                       <div className={`text-3xl font-black transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
                         168<span className="text-sm font-bold opacity-30 ml-1">/ 200</span>
                       </div>
                     </div>
                     <span className="text-green-500 font-bold text-xs mb-1">84% Accuracy</span>
                   </div>
                </div>
                
                <p className={`text-xs leading-relaxed font-medium ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Last attempt: 14 days ago. Aiming for consistent improvement is the key to mastery.</p>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

const StatItem: React.FC<{ icon: React.ReactNode, label: string, value: string, theme: string }> = ({ icon, label, value, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-500' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
        {icon}
      </div>
      <div>
        <p className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>{label}</p>
        <p className={`font-black transition-colors ${isDark ? 'text-gray-200' : 'text-slate-900'}`}>{value}</p>
      </div>
    </div>
  );
};

const SyllabusSubject: React.FC<{ name: string, topics: string[], theme: string }> = ({ name, topics, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className="space-y-6">
      <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>{name}</h4>
      <ul className="space-y-3">
        {topics.map(t => (
          <li key={t} className={`text-sm font-bold flex items-center gap-3 transition-colors ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
};

const PolicyItem: React.FC<{ label: string, value: string, color: string }> = ({ label, value, color }) => (
  <li className="flex items-center justify-between text-xs font-bold">
    <span className="opacity-50">{label}</span>
    <span className={color}>{value}</span>
  </li>
);

const ToolItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center gap-3 text-xs font-bold">
    <CheckCircle2 size={14} className="text-blue-500" />
    <span className="opacity-60">{text}</span>
  </li>
);

export default TestDetailPage;
