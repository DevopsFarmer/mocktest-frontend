
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { Play, Clock, ArrowLeft, MoreHorizontal, Award, Heart, ShoppingBag, Trash2, FileText, Check, ArrowUp, Search, X } from 'lucide-react';
import { EnrolledTest } from '../types';

const motion = motionBase as any;

interface MyTestsPageProps {
  onBack: () => void;
  onResume?: (title: string, startIndex: number) => void;
  onViewAnalysis?: (title: string) => void;
  onRemoveFromWishlist?: (testId: string) => void;
  onEnroll?: (testId: string) => void;
  tests: EnrolledTest[];
  theme?: 'light' | 'dark';
}

const MyTestsPage: React.FC<MyTestsPageProps> = ({ onBack, onResume, onViewAnalysis, onRemoveFromWishlist, onEnroll, tests, theme = 'dark' }) => {
  const [activeTab, setActiveTab] = useState<'Active' | 'Completed' | 'Wishlist'>('Active');
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const filteredTests = useMemo(() => {
    return tests.filter(test => {
      const matchesTab = test.status === activeTab;
      const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [tests, activeTab, searchQuery]);

  const getCount = (status: 'Active' | 'Completed' | 'Wishlist') => tests.filter(t => t.status === status).length;

  const tabs = [
    { id: 'Active', label: 'Purchased', icon: <ShoppingBag size={14} /> },
    { id: 'Completed', label: 'Completed', icon: <Award size={14} /> },
    { id: 'Wishlist', label: 'Wishlist', icon: <Heart size={14} /> },
  ] as const;

  const toggleMenu = (e: React.MouseEvent, testId: string) => {
    e.stopPropagation();
    setOpenMenuId(openMenuId === testId ? null : testId);
  };

  useEffect(() => {
    const handleGlobalClick = () => setOpenMenuId(null);
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  // Scroll listener for the floating button
  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        setShowScrollTop(mainContentRef.current.scrollTop > 400);
      }
    };
    const scrollContainer = mainContentRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    mainContentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`flex flex-col h-screen transition-colors duration-300 relative ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main 
        ref={mainContentRef}
        className="flex-1 overflow-y-auto p-6 sm:p-12 custom-scrollbar scroll-smooth"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>My Test Library</h1>
          </div>

          {/* Tabs */}
          <div className={`flex items-center gap-8 border-b mb-8 ${isDark ? 'border-[#1E2530]' : 'border-slate-200'}`}>
            {tabs.map((tab) => {
              const count = getCount(tab.id);
              const isActive = activeTab === tab.id;
              return (
                <button 
                  key={tab.id} 
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchQuery(''); // Reset search on tab change
                  }}
                  className={`pb-5 text-sm font-bold transition-all relative flex items-center gap-3 ${
                    isActive ? 'text-blue-600' : isDark ? 'text-gray-500 hover:text-gray-300' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {count > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                      isActive ? 'bg-blue-600 text-white' : isDark ? 'bg-[#1E2530] text-gray-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {count}
                    </span>
                  )}
                  {isActive && (
                    <motion.div layoutId="activeTabUnderline" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-blue-600 shadow-lg" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="mb-12 relative max-w-2xl">
            <div className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none ${isDark ? 'text-gray-500' : 'text-slate-300'}`}>
              <Search size={20} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${activeTab.toLowerCase()} tests...`}
              className={`w-full py-4 pl-14 pr-12 rounded-2xl border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                isDark 
                  ? 'bg-[#12161E] border-[#1E2530] text-white placeholder:text-gray-600' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-sm'
              }`}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className={`absolute inset-y-0 right-0 pr-5 flex items-center ${isDark ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <X size={18} />
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab + searchQuery}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredTests.length > 0 ? (
                filteredTests.map((test, index) => (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`border rounded-[32px] overflow-hidden group shadow-xl flex flex-col relative transition-all duration-300 hover:scale-[1.01] ${
                      isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/40 hover:border-blue-500/30' : 'bg-white border-slate-200 shadow-slate-200/50 hover:border-blue-200'
                    }`}
                  >
                    <div className="h-44 relative overflow-hidden">
                      <img src={test.image} alt={test.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90" />
                      <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#12161E]' : 'from-white/40'} via-transparent to-transparent`}></div>
                      
                      <div className="absolute top-4 right-4 z-10">
                        <button onClick={(e) => toggleMenu(e, test.id)} className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors border ${isDark ? 'bg-black/40 border-white/10 text-white hover:bg-black/60' : 'bg-white/80 border-slate-100 text-slate-600 hover:bg-white'}`}>
                          <MoreHorizontal size={18} />
                        </button>
                        <AnimatePresence>
                          {openMenuId === test.id && (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className={`absolute top-full right-0 mt-3 w-48 border rounded-2xl shadow-2xl overflow-hidden z-20 ${isDark ? 'bg-[#1A212E] border-[#1E2530]' : 'bg-white border-slate-100'}`}>
                              {activeTab === 'Wishlist' ? (
                                <button onClick={(e) => { e.stopPropagation(); onRemoveFromWishlist?.(test.id); }} className="w-full flex items-center gap-3 px-5 py-4 text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors">
                                  <Trash2 size={16} /> Remove from Saved
                                </button>
                              ) : (
                                <div className={`px-5 py-4 text-[10px] font-bold uppercase tracking-widest text-center ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Options restricted</div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {activeTab === 'Completed' && (
                        <div className="absolute bottom-4 left-4 bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5">
                           <Check size={12} strokeWidth={4} /> PASSED
                        </div>
                      )}
                    </div>
                    
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-blue-600 text-[10px] font-black tracking-[0.2em] uppercase">{test.category}</span>
                      </div>
                      <h3 className={`font-bold text-xl mb-6 leading-tight line-clamp-2 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{test.title}</h3>
                      
                      <div className="space-y-6 mt-auto">
                        {activeTab === 'Wishlist' ? (
                          <div className="flex flex-col gap-5">
                            <p className={`${isDark ? 'text-gray-500' : 'text-slate-500'} text-xs leading-relaxed font-medium`}>Interested in this test? Secure your spot and start practicing today.</p>
                            <button onClick={() => onEnroll?.(test.id)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-[18px] text-xs transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                              Enroll Now
                            </button>
                          </div>
                        ) : activeTab === 'Completed' ? (
                          <div className="space-y-6">
                            <div className={`flex justify-between items-center border p-4 rounded-2xl ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'}`}>
                              <div>
                                <p className={`text-[9px] font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Final Score</p>
                                <span className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                  {test.score}<span className={`${isDark ? 'text-gray-700' : 'text-slate-300'} font-bold text-sm`}> / {test.totalQuestions}</span>
                                </span>
                              </div>
                              <div className="text-right">
                                <p className={`text-[9px] font-bold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Accuracy</p>
                                <span className="text-green-600 font-black text-lg">{Math.round((test.score! / test.totalQuestions!) * 100)}%</span>
                              </div>
                            </div>
                            <button onClick={() => onViewAnalysis?.(test.title)} className={`w-full font-bold py-4 rounded-[18px] text-xs border transition-colors ${isDark ? 'bg-[#1A212E] border-[#1E2530] text-white hover:bg-[#252D3D]' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'}`}>
                              Analysis Report
                            </button>
                          </div>
                        ) : (
                          <div>
                            <div className="flex justify-between items-end mb-3 px-1">
                              <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Mastery Progress</span>
                              <span className="text-blue-600 text-xl font-black leading-none">{test.progress}%</span>
                            </div>
                            <div className={`h-2 w-full rounded-full overflow-hidden mb-6 ${isDark ? 'bg-[#1E2530]' : 'bg-slate-100'}`}>
                              <motion.div initial={{ width: 0 }} animate={{ width: `${test.progress}%` }} className="h-full bg-blue-600" />
                            </div>
                            <div className={`flex items-center justify-between text-[11px] font-bold ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                              <div className="flex items-center gap-2"><Clock size={14} /> {test.lastAccessed}</div>
                              <button onClick={() => onResume?.(test.title, Math.floor((test.progress / 100) * (test.totalQuestions || 50)))} className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors group/resume">
                                <Play size={14} fill="currentColor" className="group-hover/resume:scale-110 transition-transform" /> Resume
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-28 flex flex-col items-center justify-center text-center">
                  <div className={`w-24 h-24 border rounded-[32px] flex items-center justify-center mb-8 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-800' : 'bg-white border-slate-100 text-slate-200 shadow-xl shadow-slate-200/50'}`}>
                    {searchQuery ? <Search size={40} /> : (activeTab === 'Wishlist' ? <Heart size={40} /> : activeTab === 'Completed' ? <Award size={40} /> : <ShoppingBag size={40} />)}
                  </div>
                  <h3 className={`font-bold text-2xl mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {searchQuery ? 'No results found' : 'No tests available'}
                  </h3>
                  <p className="text-slate-500 max-w-sm text-sm font-medium leading-relaxed">
                    {searchQuery ? `We couldn't find any tests matching "${searchQuery}" in your ${activeTab.toLowerCase()} list.` : `Your collection in the "${activeTab}" category is currently empty.`}
                  </p>
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="mt-6 text-blue-500 font-bold hover:underline"
                    >
                      Clear search query
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="h-24" /> {/* Spacer for scrolling */}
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

export default MyTestsPage;
