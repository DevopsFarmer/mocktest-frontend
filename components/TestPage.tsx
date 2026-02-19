
import React, { useState, useEffect } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  Flag, 
  CheckCircle2, 
  X, 
  Send,
  HelpCircle,
  Layout,
  Menu,
  ChevronUp,
  ArrowLeft,
  AlertTriangle,
  Pause,
  Play
} from 'lucide-react';
import { MOCK_QUESTIONS, USER_PROFILE } from '../constants';
import { QuestionStatus } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface TestPageProps {
  onExit: () => void;
  onSubmit: (score: number, total: number) => void;
  testTitle?: string;
  startingQuestionIndex?: number;
  theme?: 'light' | 'dark';
}

const TestPage: React.FC<TestPageProps> = ({ onExit, onSubmit, testTitle = "Final Mock Exam", startingQuestionIndex = 0, theme = 'dark' }) => {
  const [currentIdx, setCurrentIdx] = useState(startingQuestionIndex);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [questionStatuses, setQuestionStatuses] = useState<Record<number, QuestionStatus>>(() => {
    const statuses: Record<number, QuestionStatus> = {};
    for (let i = 0; i < 50; i++) {
      if (i < startingQuestionIndex) statuses[i] = 'answered';
      else statuses[i] = 'not-visited';
    }
    return statuses;
  });
  
  const [timeLeft, setTimeLeft] = useState(6312);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (qIdx: number, oIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: oIdx }));
    setQuestionStatuses(prev => ({ ...prev, [qIdx]: 'answered' }));
  };

  const toggleFlag = (qIdx: number) => {
    setQuestionStatuses(prev => ({ 
      ...prev, 
      [qIdx]: prev[qIdx] === 'flagged' ? 'not-visited' : 'flagged' 
    }));
  };

  const handleFinalSubmit = () => {
    let score = 0;
    MOCK_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score++;
      }
    });
    onSubmit(score, MOCK_QUESTIONS.length);
  };

  const currentQuestion = MOCK_QUESTIONS[currentIdx];

  const statsSummary = {
    answered: Object.values(questionStatuses).filter(s => s === 'answered').length,
    notVisited: Object.values(questionStatuses).filter(s => s === 'not-visited').length,
    flagged: Object.values(questionStatuses).filter(s => s === 'flagged').length,
    skipped: Object.values(questionStatuses).filter(s => s === 'skipped').length,
  };

  return (
    <div className={`flex flex-col h-screen overflow-hidden font-sans select-none relative transition-colors duration-300 ${
      isDark ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900'
    }`}>
      {/* Header */}
      <header className={`h-16 sm:h-20 border-b flex items-center justify-between px-4 sm:px-10 z-20 flex-shrink-0 transition-colors ${
        isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-6">
          <button 
            onClick={onExit}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all group ${
              isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-400 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
            }`}
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div className="hidden sm:block">
            <h1 className={`font-bold text-sm leading-tight truncate max-w-[200px] transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{testTitle}</h1>
            <p className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{USER_PROFILE.name}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <div className={`border rounded-xl px-4 py-2 flex items-center gap-3 transition-colors ${
            isDark ? 'bg-[#1A212E] border-[#1E2530]' : 'bg-slate-50 border-slate-200'
          }`}>
            <Clock size={18} className="text-blue-500" />
            <span className={`font-black text-base sm:text-xl font-mono transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{formatTime(timeLeft)}</span>
          </div>
          
          <button 
            onClick={() => setIsPaused(true)}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all group ${
              isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-400 hover:text-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
            }`}
            title="Pause Test"
          >
            <Pause size={18} />
          </button>

          <button 
            onClick={() => setIsConfirmOpen(true)} 
            className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
          >
            <Send size={16} className="hidden sm:block" />
            Submit Test
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col p-6 sm:p-12 overflow-y-auto custom-scrollbar">
          <div className="max-w-4xl w-full mx-auto flex-1">
            <div className="flex items-center justify-between mb-8 sm:mb-12">
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Section: GENERAL • Question {currentIdx + 1}/50</span>
              <button 
                onClick={() => setIsPaletteOpen(true)}
                className="lg:hidden flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:text-blue-700"
              >
                <Menu size={16} /> View Grid
              </button>
            </div>

            <h2 className={`text-xl sm:text-3xl font-bold leading-relaxed mb-10 sm:mb-14 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {currentQuestion.text}
            </h2>

            <div className="space-y-4 sm:space-y-6">
              {currentQuestion.options.map((option, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => handleOptionSelect(currentIdx, oIdx)}
                  className={`w-full text-left p-5 sm:p-8 rounded-[24px] border transition-all duration-300 flex items-center justify-between group shadow-sm ${
                    selectedAnswers[currentIdx] === oIdx 
                      ? 'bg-blue-600/10 border-blue-500 shadow-blue-500/10' 
                      : isDark ? 'bg-[#12161E] border-[#1E2530] hover:border-gray-700' : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-5 sm:gap-8">
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedAnswers[currentIdx] === oIdx 
                        ? 'border-blue-600 bg-blue-600' 
                        : isDark ? 'border-gray-700' : 'border-slate-200 group-hover:border-blue-400'
                    }`}>
                      {selectedAnswers[currentIdx] === oIdx ? (
                        <CheckCircle2 size={16} className="text-white" />
                      ) : (
                        <span className={`text-[10px] font-black ${isDark ? 'text-gray-600' : 'text-slate-300'}`}>{String.fromCharCode(65 + oIdx)}</span>
                      )}
                    </div>
                    <span className={`font-bold text-sm sm:text-lg transition-colors ${
                      selectedAnswers[currentIdx] === oIdx 
                        ? isDark ? 'text-white' : 'text-blue-700' 
                        : isDark ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      {option}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Palette - Desktop Only */}
        <aside className={`hidden lg:flex w-[380px] border-l p-10 flex-col gap-10 overflow-y-auto custom-scrollbar transition-colors ${
          isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
        }`}>
          <PaletteContent statuses={questionStatuses} currentIdx={currentIdx} onSelect={(i) => setCurrentIdx(i)} stats={statsSummary} theme={theme} />
        </aside>
      </div>

      {/* Footer Controls */}
      <footer className={`h-24 sm:h-[120px] border-t px-4 sm:px-12 flex items-center justify-between z-20 flex-shrink-0 transition-colors ${
        isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]'
      }`}>
        <div className="flex items-center gap-3 sm:gap-6">
          <button 
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx(prev => prev - 1)}
            className={`flex items-center justify-center px-4 sm:px-10 py-4 font-black rounded-2xl border transition-all active:scale-95 disabled:opacity-20 ${
              isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white hover:bg-[#1A212E]' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft size={20} className="sm:mr-2" />
            <span className="hidden sm:inline uppercase tracking-widest text-xs">Back</span>
          </button>
          <button 
            onClick={() => toggleFlag(currentIdx)}
            className={`flex items-center justify-center px-4 sm:px-10 py-4 font-black rounded-2xl border transition-all active:scale-95 ${
              isDark ? 'bg-orange-500/10 border-orange-500/30 text-orange-500 hover:bg-orange-500/20' : 'bg-orange border-orange-200 text-orange-600 hover:bg-orange-100'
            }`}
          >
            <Flag size={20} className="sm:mr-2" />
            <span className="hidden sm:inline uppercase tracking-widest text-xs">Flag</span>
          </button>
        </div>

        <button 
          onClick={() => setCurrentIdx(prev => Math.min(prev + 1, 49))}
          className="flex items-center gap-3 sm:gap-4 px-8 sm:px-16 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-2xl shadow-blue-600/20 text-xs sm:text-base active:scale-95 transition-all"
        >
          SAVE & CONTINUE
          <ChevronRight size={20} />
        </button>
      </footer>

      {/* Pause Overlay */}
      <AnimatePresence>
        {isPaused && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className={`max-w-md w-full border rounded-[40px] p-10 text-center shadow-2xl ${
                isDark ? 'bg-[#12161E] border-[#1E2530] text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center mx-auto mb-8 text-blue-500">
                <Pause size={40} />
              </div>
              <h2 className="text-3xl font-black mb-4 tracking-tight">Test Paused</h2>
              <p className={`text-sm font-medium mb-10 leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                The timer has been stopped. Take a breather. Questions are hidden while the test is paused to ensure exam integrity.
              </p>
              <button 
                onClick={() => setIsPaused(false)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[22px] flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 transition-all active:scale-95"
              >
                <Play size={20} fill="white" />
                Resume Test
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {isConfirmOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsConfirmOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md border rounded-[40px] p-10 shadow-2xl overflow-hidden transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-500">
                  <AlertTriangle size={32} />
                </div>
                <h3 className={`text-2xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Submit Test?</h3>
                <p className={`text-sm font-medium mb-10 leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                  You have answered <strong>{statsSummary.answered}</strong> out of 50 questions. Are you sure you want to finalize and submit your responses?
                </p>
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleFinalSubmit}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98]"
                  >
                    Confirm Submission
                  </button>
                  <button 
                    onClick={() => setIsConfirmOpen(false)}
                    className={`w-full font-bold py-4 rounded-2xl border transition-all ${
                      isDark ? 'border-gray-800 text-gray-500 hover:bg-white/5' : 'border-slate-100 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    Keep Working
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Palette Overlay */}
      <AnimatePresence>
        {isPaletteOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsPaletteOpen(false)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`absolute bottom-0 inset-x-0 rounded-t-[40px] p-8 max-h-[85vh] overflow-y-auto custom-scrollbar shadow-2xl transition-colors ${
                isDark ? 'bg-[#12161E]' : 'bg-white'
              }`}
            >
              <div className={`w-12 h-1.5 rounded-full mx-auto mb-8 transition-colors ${isDark ? 'bg-gray-700' : 'bg-slate-200'}`} onClick={() => setIsPaletteOpen(false)} />
              <div className="flex items-center justify-between mb-10">
                <h3 className={`font-black tracking-[0.2em] uppercase text-xs transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Question Grid</h3>
                <button onClick={() => setIsPaletteOpen(false)} className={isDark ? 'text-gray-500' : 'text-slate-400'}><X size={24} /></button>
              </div>
              <PaletteContent statuses={questionStatuses} currentIdx={currentIdx} onSelect={(i) => { setCurrentIdx(i); setIsPaletteOpen(false); }} stats={statsSummary} theme={theme} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PaletteContent: React.FC<{ statuses: Record<number, any>, currentIdx: number, onSelect: (i: number) => void, stats: any, theme: string }> = ({ statuses, currentIdx, onSelect, stats, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-4 rounded-2xl border transition-colors ${isDark ? 'bg-blue-600/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'}`}>
          <div className="text-2xl font-black text-blue-600 leading-none">{stats.answered}</div>
          <div className="text-[9px] font-black text-blue-600 opacity-60 uppercase tracking-widest mt-2">Saved</div>
        </div>
        <div className={`p-4 rounded-2xl border transition-colors ${isDark ? 'bg-orange-600/10 border-orange-500/20' : 'bg-orange-50 border-orange-100'}`}>
          <div className="text-2xl font-black text-orange-600 leading-none">{stats.flagged}</div>
          <div className="text-[9px] font-black text-orange-600 opacity-60 uppercase tracking-widest mt-2">Flagged</div>
        </div>
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-3">
        {Array.from({ length: 50 }).map((_, i) => {
          const isActive = currentIdx === i;
          const status = statuses[i];
          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              className={`h-11 rounded-xl font-black text-xs flex items-center justify-center border transition-all duration-200 ${
                isActive 
                  ? 'ring-2 ring-blue-500 ring-offset-4 ' + (isDark ? 'ring-offset-[#12161E]' : 'ring-offset-white')
                  : ''
              } ${
                status === 'answered' ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20' :
                status === 'flagged' ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20' :
                isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-600 hover:border-gray-500' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className={`border rounded-2xl p-5 flex items-start gap-4 transition-colors ${
        isDark ? 'bg-blue-600/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'
      }`}>
        <HelpCircle size={20} className="text-blue-600 flex-shrink-0" />
        <p className={`text-[11px] leading-relaxed font-bold ${isDark ? 'text-gray-400' : 'text-blue-800'}`}>Auto-save is currently active. Your progress is synced to our secure cloud servers every 30 seconds.</p>
      </div>
    </div>
  );
};

export default TestPage;
