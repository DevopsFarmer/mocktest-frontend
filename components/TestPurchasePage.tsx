
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { 
  Star, 
  CheckCircle2, 
  ChevronRight, 
  Zap, 
  Clock, 
  Monitor, 
  Award, 
  Layout, 
  FileText,
  ArrowLeft,
  Heart
} from 'lucide-react';
import { TestItem } from '../types';

const motion = motionBase as any;

interface TestPurchasePageProps {
  test: TestItem;
  onBack: () => void;
  onNavigate?: (id: string) => void;
  onCheckout?: () => void;
  onAddToWishlist?: (test: TestItem) => void;
  onRemoveFromWishlist?: (testId: string) => void;
  isWishlisted?: boolean;
  theme?: 'light' | 'dark';
}

const TestPurchasePage: React.FC<TestPurchasePageProps> = ({ 
  test, 
  onBack, 
  onNavigate, 
  onCheckout, 
  onAddToWishlist, 
  onRemoveFromWishlist,
  isWishlisted,
  theme = 'dark'
}) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden font-sans transition-colors duration-300 ${
      isDark ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900'
    }`}>
      {/* Navbar */}
      <nav className={`h-16 sm:h-20 border-b flex items-center justify-between px-4 sm:px-10 flex-shrink-0 z-20 transition-colors ${
        isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-4">
          <button onClick={onBack} className={`p-2 transition-colors border rounded-xl ${
            isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
          }`}>
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <Layout size={18} fill="white" />
            </div>
            <span className={`font-bold text-lg tracking-tight hidden sm:block ${isDark ? 'text-white' : 'text-slate-900'}`}>MockMaster</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`hidden md:flex items-center gap-6 mr-6 text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
            <button className="hover:text-blue-600 transition-colors">Courses</button>
            <button className="hover:text-blue-600 transition-colors">About</button>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-blue-600/20">
            Join Pro
          </button>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto py-6 sm:py-12 px-4 sm:px-8">
          
          <div className={`flex items-center gap-2 text-[10px] font-bold mb-8 uppercase tracking-widest overflow-hidden whitespace-nowrap ${
            isDark ? 'text-gray-500' : 'text-slate-400'
          }`}>
            <span className="cursor-pointer hover:text-blue-600" onClick={() => onNavigate?.('dashboard')}>Home</span>
            <ChevronRight size={10} className="flex-shrink-0" />
            <span className={`truncate ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{test.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-16">
            <div className="lg:col-span-2">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-4xl sm:text-5xl font-black mb-6 leading-tight tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}
              >
                {test.title} <span className="text-blue-600">Mock Exams 2024</span>
              </motion.h1>
              
              <p className={`text-lg sm:text-xl mb-10 leading-relaxed font-medium max-w-2xl ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Master your field with high-fidelity practice tests designed by top-tier educators to replicate the actual exam environment.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12 mb-12">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 text-yellow-500 font-black text-2xl mb-1">
                    4.8 <Star size={18} fill="currentColor" />
                  </div>
                  <p className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>2.4k Student reviews</p>
                </div>
                <div className={`h-12 w-[1px] hidden sm:block ${isDark ? 'bg-[#1E2530]' : 'bg-slate-200'}`}></div>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className={`w-10 h-10 rounded-full border-2 ${isDark ? 'border-[#0B0E14] ring-1 ring-[#1E2530]' : 'border-white shadow-sm'}`} />)}
                  </div>
                  <p className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>+12,400 Students</p>
                </div>
              </div>

              {/* Purchase Card for Mobile */}
              <div className={`lg:hidden border rounded-[32px] p-8 mb-12 shadow-2xl relative overflow-hidden transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}>
                 <PriceDisplay 
                    test={test} 
                    onCheckout={onCheckout} 
                    onAddToWishlist={() => onAddToWishlist?.(test)} 
                    onRemoveFromWishlist={() => onRemoveFromWishlist?.(test.id)}
                    isWishlisted={isWishlisted}
                    theme={theme}
                 />
              </div>

              <div className="space-y-14">
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600 border border-blue-500/20">
                      <Zap size={20} />
                    </div>
                    <h3 className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>About this Exam</h3>
                  </div>
                  <p className={`text-sm sm:text-base leading-relaxed max-w-3xl ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    This bundle is meticulously crafted to help you pass on your very first attempt. Our questions cover the latest syllabus updates, focused on core principles, architecture, and complex scenario-based problem solving.
                  </p>
                </section>

                <section className={`border rounded-[40px] p-8 sm:p-10 relative overflow-hidden transition-colors ${
                  isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <h3 className={`text-xl font-bold mb-8 flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <CheckCircle2 className="text-blue-600" /> What you'll learn
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    <LearningFeature text="Core Architecture & Fundamentals" theme={theme} />
                    <LearningFeature text="Global Infrastructure Standards" theme={theme} />
                    <LearningFeature text="Security & Shared Responsibility" theme={theme} />
                    <LearningFeature text="Billing & Cost Optimization" theme={theme} />
                    <LearningFeature text="High Availability Design" theme={theme} />
                    <LearningFeature text="Disaster Recovery Patterns" theme={theme} />
                  </div>
                </section>
              </div>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`border rounded-[40px] p-10 shadow-2xl sticky top-10 overflow-hidden transition-colors ${
                  isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'
                }`}
              >
                <PriceDisplay 
                  test={test} 
                  onCheckout={onCheckout} 
                  onAddToWishlist={() => onAddToWishlist?.(test)} 
                  onRemoveFromWishlist={() => onRemoveFromWishlist?.(test.id)}
                  isWishlisted={isWishlisted}
                  theme={theme}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const PriceDisplay: React.FC<{ 
  test: TestItem, 
  onCheckout?: () => void, 
  onAddToWishlist?: () => void,
  onRemoveFromWishlist?: () => void,
  isWishlisted?: boolean,
  theme?: 'light' | 'dark'
}> = ({ test, onCheckout, onAddToWishlist, onRemoveFromWishlist, isWishlisted, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className="space-y-8 relative z-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-3">
          <h2 className={`text-4xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{test.price || '$19.99'}</h2>
          <span className={`text-lg line-through ${isDark ? 'text-gray-600' : 'text-slate-300'}`}>$84.99</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-green-500/10 text-green-600 text-[10px] font-black px-2.5 py-1 rounded-lg border border-green-500/20">76% DISCOUNT</span>
          <span className="text-red-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5">
            <Clock size={12} className="animate-pulse" /> Sale ends in 2 days
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <button 
          onClick={onCheckout} 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[22px] text-sm shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02]"
        >
          Enroll in Course
        </button>
        <button 
          onClick={isWishlisted ? onRemoveFromWishlist : onAddToWishlist}
          className={`w-full font-black py-5 rounded-[22px] text-sm border transition-all flex items-center justify-center gap-2 ${
            isWishlisted 
            ? isDark ? 'bg-blue-600/10 border-blue-500/30 text-blue-500 hover:bg-blue-600/20' : 'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100'
            : isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-[#1E2530]' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          {isWishlisted ? (
            <><CheckCircle2 size={16} /> In Wishlist</>
          ) : (
            <><Heart size={16} className="text-red-500" /> Add to Wishlist</>
          )}
        </button>
      </div>

      <div className={`space-y-5 pt-8 border-t ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
        <p className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Package Includes:</p>
        <FeatureItem icon={<FileText size={18} />} text="10 Comprehensive Mock Exams" theme={theme} />
        <FeatureItem icon={<Monitor size={18} />} text="Access on Mobile and TV" theme={theme} />
        <FeatureItem icon={<Clock size={18} />} text="Lifetime Full Access" theme={theme} />
        <FeatureItem icon={<Award size={18} />} text="Certificate of Completion" theme={theme} />
      </div>
    </div>
  );
};

const LearningFeature: React.FC<{ text: string, theme?: 'light' | 'dark' }> = ({ text, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className="flex items-start gap-3 group">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
        isDark ? 'bg-blue-600/20 group-hover:bg-blue-600/40' : 'bg-blue-50 group-hover:bg-blue-100'
      }`}>
        <CheckCircle2 size={12} className="text-blue-600" />
      </div>
      <span className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-400 group-hover:text-gray-200' : 'text-slate-500 group-hover:text-slate-900'}`}>{text}</span>
    </div>
  );
};

const FeatureItem: React.FC<{ icon: React.ReactNode; text: string; theme?: 'light' | 'dark' }> = ({ icon, text, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`flex items-center gap-4 text-xs font-bold group transition-colors ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
      <div className={`transition-colors ${isDark ? 'text-gray-600 group-hover:text-blue-500' : 'text-slate-300 group-hover:text-blue-600'}`}>{icon}</div>
      {text}
    </div>
  );
};

export default TestPurchasePage;
