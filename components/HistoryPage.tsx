
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  Award, 
  Clock, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  ListFilter,
  ArrowUp
} from 'lucide-react';
import { TEST_HISTORY } from '../constants';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface HistoryPageProps {
  onBack: () => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

type SortOption = 'date-newest' | 'date-oldest' | 'score-highest' | 'score-lowest' | 'title-az';

const HistoryPage: React.FC<HistoryPageProps> = ({ onBack, theme = 'dark' }) => {
  const [sortOption, setSortOption] = useState<SortOption>('date-newest');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const sortedHistory = useMemo(() => {
    return [...TEST_HISTORY].sort((a, b) => {
      switch (sortOption) {
        case 'date-newest':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'date-oldest':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'score-highest':
          return b.score - a.score;
        case 'score-lowest':
          return a.score - b.score;
        case 'title-az':
          return a.testTitle.localeCompare(b.testTitle);
        default:
          return 0;
      }
    });
  }, [sortOption]);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setShowScrollTop(scrollContainerRef.current.scrollTop > 400);
      }
    };
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`flex flex-col h-full overflow-hidden relative transition-colors ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-6 sm:p-10 custom-scrollbar scroll-smooth"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Test History</h1>
          </div>

          {/* Performance Snapshot */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Overall Average', value: '78%', sub: 'Last 20 tests' },
              { label: 'Highest Score', value: '96%', sub: 'Physics Section' },
              { label: 'Total Attempts', value: `${TEST_HISTORY.length}`, sub: 'Across all categories' },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`border rounded-3xl p-6 relative overflow-hidden group transition-colors ${
                  isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{stat.label}</p>
                <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{stat.value}</h2>
                <p className={`text-[10px] font-medium mt-1 uppercase tracking-wider ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>{stat.sub}</p>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              </motion.div>
            ))}
          </div>

          {/* History List */}
          <div className={`border rounded-[32px] overflow-hidden transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/40'}`}>
            {/* Sticky Filter Header */}
            <div className={`p-6 sm:p-8 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 backdrop-blur-md z-20 transition-colors ${isDark ? 'border-[#1E2530] bg-[#12161E]/95' : 'border-slate-100 bg-white/95'}`}>
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Detailed Log</h3>
              <div className="flex flex-wrap gap-4">
                <div className={`flex items-center gap-2 border rounded-xl px-3 py-1.5 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530] hover:border-blue-500/50' : 'bg-slate-50 border-slate-200 hover:border-blue-200'}`}>
                  <ListFilter size={14} className="text-blue-500" />
                  <select 
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="bg-transparent text-xs font-bold border-none focus:ring-0 cursor-pointer outline-none transition-colors"
                    style={{ color: isDark ? '#D1D5DB' : '#334155' }}
                  >
                    <option value="date-newest" className={isDark ? 'bg-[#12161E]' : 'bg-white'}>Newest Date</option>
                    <option value="date-oldest" className={isDark ? 'bg-[#12161E]' : 'bg-white'}>Oldest Date</option>
                    <option value="score-highest" className={isDark ? 'bg-[#12161E]' : 'bg-white'}>Highest Score</option>
                    <option value="score-lowest" className={isDark ? 'bg-[#12161E]' : 'bg-white'}>Lowest Score</option>
                    <option value="title-az" className={isDark ? 'bg-[#12161E]' : 'bg-white'}>Title (A-Z)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={`divide-y ${isDark ? 'divide-[#1E2530]' : 'divide-slate-50'}`}>
              <AnimatePresence mode="popLayout">
                {sortedHistory.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.5) }}
                    className={`p-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer group ${isDark ? 'hover:bg-[#1A212E]' : 'hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        item.status === 'Completed' ? 'bg-green-500/10 text-green-500' : 
                        item.status === 'In Progress' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {item.status === 'Completed' ? <CheckCircle size={24} /> : 
                         item.status === 'In Progress' ? <AlertCircle size={24} /> : <XCircle size={24} />}
                      </div>
                      <div className="min-w-0">
                        <h4 className={`font-bold transition-colors truncate ${isDark ? 'text-white group-hover:text-blue-400' : 'text-slate-900 group-hover:text-blue-600'}`}>{item.testTitle}</h4>
                        <div className={`flex items-center gap-4 mt-1 text-[10px] font-bold ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                          <span className={`uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-300'}`}>{item.category}</span>
                          <span className="flex items-center gap-1.5"><Calendar size={14} /> {item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-10">
                      <div className="text-right">
                        <div className={`font-black text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.score}/{item.totalQuestions}</div>
                        <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase justify-end ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>
                          <Clock size={12} /> {item.timeSpent}
                        </div>
                      </div>
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${isDark ? 'border-[#1E2530] text-gray-600 group-hover:text-white group-hover:border-blue-500 group-hover:bg-blue-500/10' : 'border-slate-100 text-slate-300 group-hover:text-blue-600 group-hover:border-blue-200 group-hover:bg-blue-50'}`}>
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-10 right-10 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-blue-600/40 hover:bg-blue-700 transition-colors z-50 border border-blue-400/20"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HistoryPage;
