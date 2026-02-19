
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Clock, 
  FileText, 
  X, 
  Filter,
  GraduationCap,
  HeartPulse,
  Brain,
  Scale,
  Languages,
  ArrowLeft,
  ArrowUp,
  Check,
  MoreVertical,
  Heart,
  Search
} from 'lucide-react';
import { BROWSE_TESTS } from '../constants';
import { TestItem, AppNotification } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface BrowsePageProps {
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onViewAll: () => void;
  onNotificationClick: (id: string) => void;
  onBack?: () => void;
  onNavigate?: (id: string) => void;
  onTestSelect?: (test: TestItem) => void;
  onEnrollSelect?: (test: TestItem) => void;
  onAddToWishlist?: (test: TestItem) => void;
  wishlistedIds?: string[];
  theme?: 'light' | 'dark';
}

const CATEGORIES = [
  { id: 'ENGINEERING', label: 'Engineering', icon: <GraduationCap size={16} /> },
  { id: 'MEDICAL', label: 'Medical', icon: <HeartPulse size={16} /> },
  { id: 'APTITUDE', label: 'Aptitude', icon: <Brain size={16} /> },
  { id: 'CIVIL SERVICES', label: 'Civil Services', icon: <Scale size={16} /> },
];

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Expert'];

const PRICE_OPTIONS = [
  { id: 'any', label: 'Any Price' },
  { id: 'free', label: 'Free Tests' },
  { id: 'paid', label: 'Paid Tests' },
];

const TIME_OPTIONS = [
  { id: 'any', label: 'Any Time' },
  { id: 'short', label: '< 60 mins' },
  { id: 'medium', label: '60 - 120 mins' },
  { id: 'long', label: '> 120 mins' },
];

const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'questions', label: 'Most Questions' },
];

const ITEMS_PER_PAGE = 6;

const BrowsePage: React.FC<BrowsePageProps> = ({ 
  onBack, 
  onTestSelect,
  onEnrollSelect,
  onAddToWishlist,
  wishlistedIds = [],
  theme = 'dark'
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState('any');
  const [selectedTime, setSelectedTime] = useState('any');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const mainContentRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const filteredTests = useMemo(() => {
    let result = [...BROWSE_TESTS].filter(test => {
      const matchesSearch = !searchQuery || test.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || test.category.toUpperCase() === selectedCategory.toUpperCase();
      
      const matchesPrice = selectedPrice === 'any' || 
        (selectedPrice === 'free' && test.isFree) || 
        (selectedPrice === 'paid' && !test.isFree);

      const matchesTime = selectedTime === 'any' ||
        (selectedTime === 'short' && test.duration < 60) ||
        (selectedTime === 'medium' && test.duration >= 60 && test.duration <= 120) ||
        (selectedTime === 'long' && test.duration > 120);

      const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(test.difficulty);

      return matchesSearch && matchesCategory && matchesPrice && matchesTime && matchesDifficulty;
    });

    switch (selectedSort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'questions':
        result.sort((a, b) => b.questions - a.questions);
        break;
      default: // newest
        result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [selectedCategory, selectedPrice, selectedTime, selectedDifficulties, selectedSort, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedPrice, selectedTime, selectedDifficulties, selectedSort, searchQuery]);

  const totalPages = Math.ceil(filteredTests.length / ITEMS_PER_PAGE);
  const displayedTests = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTests.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTests, currentPage]);

  const toggleDifficulty = (level: string) => {
    setSelectedDifficulties(prev => 
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedDifficulties([]);
    setSelectedPrice('any');
    setSelectedTime('any');
    setSelectedSort('newest');
    setSearchQuery('');
  };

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

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    mainContentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`flex h-full overflow-hidden transition-colors ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <aside className={`w-64 lg:w-72 border-r p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-shrink-0 transition-colors ${isDark ? 'border-[#1E2530] bg-[#12161E]/30' : 'border-slate-100 bg-white shadow-sm'}`}>
        <div className="mb-10">
          <h3 className={`font-bold mb-6 text-sm tracking-wide uppercase opacity-60 ${isDark ? 'text-white' : 'text-slate-900'}`}>Categories</h3>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border ${
                  selectedCategory === cat.id 
                    ? 'bg-blue-600/10 text-blue-500 shadow-sm border-blue-600/20' 
                    : isDark ? 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/30 border-transparent' : 'text-slate-400 hover:text-blue-600 hover:bg-slate-50 border-transparent'
                }`}
              >
                {cat.icon}
                <span className="text-sm font-semibold">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h3 className={`font-bold mb-6 text-sm tracking-wide uppercase opacity-60 ${isDark ? 'text-white' : 'text-slate-900'}`}>Difficulty</h3>
          <div className="space-y-4">
            {DIFFICULTIES.map((level) => (
              <label key={level} className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${selectedDifficulties.includes(level) ? 'border-blue-500' : isDark ? 'border-gray-700 group-hover:border-blue-500' : 'border-slate-200 group-hover:border-blue-600'}`}>
                  <div className={`w-2.5 h-2.5 bg-blue-600 rounded-sm transition-opacity ${selectedDifficulties.includes(level) ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedDifficulties.includes(level)}
                  onChange={() => toggleDifficulty(level)}
                />
                <span className={`text-sm font-medium transition-colors ${selectedDifficulties.includes(level) ? (isDark ? 'text-gray-200' : 'text-slate-900') : (isDark ? 'text-gray-500 group-hover:text-gray-300' : 'text-slate-400 group-hover:text-slate-600')}`}>{level}</span>
              </label>
            ))}
          </div>
        </div>

        <button 
          onClick={clearFilters}
          className={`w-full mt-8 py-3 border text-xs font-bold rounded-xl transition-colors uppercase tracking-widest ${
            isDark ? 'border-[#1E2530] text-gray-500 hover:bg-gray-800/30 hover:text-gray-300' : 'border-slate-100 text-slate-400 hover:bg-slate-50 hover:text-slate-600'
          }`}
        >
          Clear All Filters
        </button>
      </aside>

      <main 
        ref={mainContentRef}
        className="flex-1 overflow-y-auto p-6 sm:p-10 custom-scrollbar relative"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Browse Tests</h1>
          </div>

          {/* New Search Bar Section */}
          <div className="mb-12 relative max-w-2xl">
            <div className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none ${isDark ? 'text-gray-500' : 'text-slate-300'}`}>
              <Search size={20} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by test title, keyword or topic..."
              className={`w-full py-4 pl-14 pr-6 rounded-2xl border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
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

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex-1">
              <FilterDropdown 
                label={`Sort: ${SORT_OPTIONS.find(o => o.id === selectedSort)?.label}`} 
                options={SORT_OPTIONS}
                value={selectedSort}
                onChange={setSelectedSort}
                theme={theme}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <FilterDropdown 
                label={`Price: ${PRICE_OPTIONS.find(o => o.id === selectedPrice)?.label || 'Any'}`} 
                options={PRICE_OPTIONS}
                value={selectedPrice}
                onChange={setSelectedPrice}
                theme={theme}
              />
              <FilterDropdown 
                label={`Time: ${TIME_OPTIONS.find(o => o.id === selectedTime)?.label || 'Any'}`} 
                options={TIME_OPTIONS}
                value={selectedTime}
                onChange={setSelectedTime}
                theme={theme}
              />
            </div>
          </div>

          <div className={`flex items-center gap-4 mb-10 sticky top-0 backdrop-blur-md py-4 z-10 transition-colors ${isDark ? 'bg-[#0B0E14]/80' : 'bg-[#F8FAFC]/80'}`}>
            <AnimatePresence>
              {selectedCategory && (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center gap-2 bg-blue-600/10 border border-blue-600/30 text-blue-500 px-4 py-2 rounded-xl text-xs font-bold group cursor-pointer hover:bg-blue-600/20 transition-all"
                >
                  {CATEGORIES.find(c => c.id === selectedCategory)?.label || selectedCategory}
                  <X size={14} className="text-blue-600" />
                </motion.div>
              )}
              {selectedDifficulties.map(diff => (
                <motion.div 
                  key={diff}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={() => toggleDifficulty(diff)}
                  className={`flex items-center gap-2 border px-4 py-2 rounded-xl text-xs font-bold group cursor-pointer transition-all ${
                    isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-300 hover:bg-gray-800' : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  {diff}
                  <X size={14} className={isDark ? 'text-gray-500' : 'text-slate-400'} />
                </motion.div>
              ))}
              {searchQuery && (
                 <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={() => setSearchQuery('')}
                  className={`flex items-center gap-2 border px-4 py-2 rounded-xl text-xs font-bold group cursor-pointer transition-all ${
                    isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-300 hover:bg-gray-800' : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  Search: "{searchQuery}"
                  <X size={14} className={isDark ? 'text-gray-500' : 'text-slate-400'} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence mode="popLayout">
            {displayedTests.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedTests.map((test) => (
                  <motion.div
                    key={test.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TestCard 
                      test={test} 
                      onClick={() => onTestSelect?.(test)} 
                      onEnroll={() => onEnrollSelect?.(test)} 
                      onWishlist={() => onAddToWishlist?.(test)}
                      isWishlisted={wishlistedIds.includes(test.id)}
                      theme={theme}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 text-center"
              >
                <p className="text-gray-500 text-lg">No tests match your current filters.</p>
                <button onClick={clearFilters} className="text-blue-500 mt-4 font-bold hover:underline">Reset All Filters</button>
              </motion.div>
            )}
          </AnimatePresence>

          {totalPages > 1 && (
            <div className="flex justify-center mt-16 mb-8">
              <div className="flex items-center gap-2">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors disabled:opacity-20 disabled:cursor-not-allowed ${
                    isDark ? 'border-[#1E2530] text-gray-500 hover:bg-gray-800' : 'border-slate-100 text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>
                
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNum = i + 1;
                  const shouldShow = totalPages <= 5 || 
                                   pageNum === 1 || 
                                   pageNum === totalPages || 
                                   Math.abs(pageNum - currentPage) <= 1;
                                   
                  if (!shouldShow) {
                    if (pageNum === 2 || pageNum === totalPages - 1) {
                       return <span key={pageNum} className="text-gray-600 px-1 font-bold">...</span>;
                    }
                    return null;
                  }

                  return (
                    <button 
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 flex items-center justify-center rounded-lg border font-bold text-sm transition-all ${
                        currentPage === pageNum 
                          ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                          : isDark ? 'border-[#1E2530] text-gray-500 hover:bg-gray-800' : 'border-slate-100 text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-colors disabled:opacity-20 disabled:cursor-not-allowed ${
                    isDark ? 'border-[#1E2530] text-gray-500 hover:bg-gray-800' : 'border-slate-100 text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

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

const FilterDropdown: React.FC<{ 
  label: string; 
  options: { id: string, label: string }[];
  value: string;
  onChange: (id: string) => void;
  theme?: 'light' | 'dark';
}> = ({ label, options, value, onChange, theme = 'dark' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`border px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
          isOpen 
            ? 'border-blue-500 shadow-lg shadow-blue-500/10' 
            : ''
        } ${isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-300 hover:bg-[#1A212E]' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}
      >
        {label}
        <ChevronDown size={14} className={`${isDark ? 'text-gray-500' : 'text-slate-400'} transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={`absolute top-full right-0 mt-2 w-48 border rounded-2xl shadow-2xl z-50 overflow-hidden ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-100'}`}
          >
            <div className="py-1">
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    onChange(option.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-xs font-medium transition-colors ${
                    value === option.id 
                      ? 'text-blue-500 bg-blue-500/5' 
                      : isDark ? 'text-gray-400 hover:bg-gray-800/50' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                  {value === option.id && <Check size={14} />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TestCard: React.FC<{ test: TestItem; onClick?: () => void; onEnroll?: () => void; onWishlist?: () => void, isWishlisted?: boolean, theme?: 'light' | 'dark' }> = ({ test, onClick, onEnroll, onWishlist, isWishlisted, theme = 'dark' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isWishlisted) {
      onWishlist?.();
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.div 
      whileHover={{ y: -6 }}
      className={`border rounded-3xl overflow-hidden group transition-all duration-300 hover:shadow-2xl h-full flex flex-col ${
        isDark ? 'bg-[#12161E] border-[#1E2530] hover:shadow-blue-900/10' : 'bg-white border-slate-200 hover:shadow-slate-200/40'
      }`}
    >
      <div className="h-44 relative overflow-hidden flex-shrink-0">
        <div className="w-full h-full cursor-pointer" onClick={onClick}>
          <img src={test.image} alt={test.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          {test.isFeatured && (
            <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded tracking-widest uppercase">
              Featured
            </div>
          )}
          <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-[10px] font-bold text-white px-2 py-1 rounded-lg border border-white/10">
            {test.difficulty}
          </div>
        </div>

        {/* Three-dot menu */}
        <div className="absolute top-4 right-4 z-20" ref={menuRef}>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMenuOpen(!isMenuOpen); }}
            className="w-8 h-8 rounded-lg bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors"
          >
            <MoreVertical size={16} />
          </button>
          
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className={`absolute top-full right-0 mt-2 w-44 border rounded-xl shadow-2xl overflow-hidden z-30 ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-100'}`}
              >
                <button 
                  onClick={handleWishlistClick}
                  className={`w-full px-4 py-3 text-left text-xs font-bold transition-colors flex items-center gap-2.5 ${isWishlisted ? 'text-blue-500 cursor-default bg-blue-500/5' : isDark ? 'text-gray-300 hover:bg-[#1A212E] hover:text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {isWishlisted ? <Check size={14} className="text-blue-500" /> : <Heart size={14} className="text-red-500" />}
                  {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3 cursor-pointer" onClick={onClick}>
          <span className="text-blue-500 text-[10px] font-bold tracking-widest uppercase">{test.category}</span>
        </div>
        
        <h3 className={`font-bold text-lg mb-4 line-clamp-1 cursor-pointer ${isDark ? 'text-white' : 'text-slate-900'}`} onClick={onClick}>{test.title}</h3>
        
        <div className="flex items-center gap-5 text-gray-500 text-[11px] font-semibold mb-6">
          <div className="flex items-center gap-2">
            <Clock size={14} className={isDark ? 'text-gray-600' : 'text-slate-300'} />
            {test.duration} mins
          </div>
          <div className="flex items-center gap-2">
            <FileText size={14} className={isDark ? 'text-gray-600' : 'text-slate-300'} />
            {test.questions} Qs
          </div>
        </div>
        
        <div className={`pt-5 border-t flex items-center justify-between mt-auto ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
          <span className={`text-xl font-black ${test.isFree ? 'text-green-500' : isDark ? 'text-white' : 'text-slate-900'}`}>
            {test.isFree ? 'FREE' : test.price}
          </span>
          
          {test.isFree ? (
            <button className={`font-bold px-6 py-2 rounded-xl text-xs transition-colors ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`} onClick={onEnroll}>
              Try Now
            </button>
          ) : (
            <button className="bg-blue-600 text-white font-bold px-6 py-2 rounded-xl text-xs hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20" onClick={onEnroll}>
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BrowsePage;
