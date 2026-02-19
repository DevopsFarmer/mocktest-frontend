import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Bell, Check, Info, AlertTriangle, MoreVertical, Search, Trash2, ArrowUp } from 'lucide-react';
import { AppNotification } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface NotificationsPageProps {
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onBack: () => void;
  onNotificationClick: (id: string) => void;
  theme?: 'light' | 'dark';
}

type FilterType = 'all' | 'unread' | 'read';

const NotificationsPage: React.FC<NotificationsPageProps> = ({ 
  notifications, 
  onMarkAllAsRead, 
  onClearAll,
  onBack,
  onNotificationClick,
  theme = 'dark'
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const mainContentRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        setShowScrollTop(mainContentRef.current.scrollTop > 300);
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

  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      // Search matching
      const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           n.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filter matching
      let matchesFilter = true;
      if (filterType === 'unread') matchesFilter = !n.isRead;
      if (filterType === 'read') matchesFilter = n.isRead;

      return matchesSearch && matchesFilter;
    });
  }, [notifications, filterType, searchQuery]);

  return (
    <div className={`flex flex-col h-full overflow-hidden transition-colors relative ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main 
        ref={mainContentRef}
        className="flex-1 overflow-y-auto p-6 sm:p-10 custom-scrollbar scroll-smooth"
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-6">
              <button 
                onClick={onBack}
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all group ${
                  isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white hover:border-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm'
                }`}
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div>
                <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Notifications</h1>
                <p className={`${isDark ? 'text-gray-500' : 'text-slate-500'} text-sm font-medium`}>Stay updated with your activities and platform alerts</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={onMarkAllAsRead}
                className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-600 font-bold px-5 py-2.5 rounded-xl text-[10px] uppercase tracking-widest transition-all border border-blue-600/20"
              >
                Mark all read
              </button>
              <button 
                onClick={onClearAll}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold px-5 py-2.5 rounded-xl text-[10px] uppercase tracking-widest transition-all border border-red-500/20 flex items-center gap-2"
              >
                <Trash2 size={14} />
                Clear All
              </button>
            </div>
          </div>

          {/* Filters Bar */}
          <div className={`border rounded-2xl p-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="flex items-center gap-3">
               <button 
                onClick={() => setFilterType('all')}
                className={`text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-widest transition-all ${
                  filterType === 'all' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : isDark ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-blue-600'
                }`}
               >
                 All
               </button>
               <button 
                onClick={() => setFilterType('unread')}
                className={`text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-widest transition-all ${
                  filterType === 'unread' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : isDark ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-blue-600'
                }`}
               >
                 Unread
               </button>
               <button 
                onClick={() => setFilterType('read')}
                className={`text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-widest transition-all ${
                  filterType === 'read' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : isDark ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-blue-600'
                }`}
               >
                 Read
               </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:flex-none">
                <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-600' : 'text-slate-300'}`} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter notifications..." 
                  className={`border rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-blue-500 w-full sm:w-48 transition-all ${
                    isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-400' : 'bg-slate-50 border-slate-100 text-slate-700'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification, idx) => (
                  <motion.div 
                    key={notification.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => onNotificationClick(notification.id)}
                    className={`border rounded-[24px] p-6 flex items-start gap-6 group cursor-pointer transition-all ${
                      isDark ? 'bg-[#12161E] border-[#1E2530] hover:border-blue-500/30' : 'bg-white border-slate-200 hover:border-blue-200 shadow-sm'
                    } ${!notification.isRead ? 'border-l-4 border-l-blue-600' : 'opacity-70'}`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-colors ${
                      notification.type === 'success' ? 'bg-green-500/10' : 
                      notification.type === 'warning' ? 'bg-yellow-500/10' : 'bg-blue-500/10'
                    }`}>
                      <NotificationIcon type={notification.type} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1 gap-2">
                        <h3 className={`font-bold text-lg truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{notification.title}</h3>
                        <span className={`text-[10px] font-bold uppercase tracking-widest whitespace-nowrap ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>{notification.time}</span>
                      </div>
                      <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{notification.description}</p>
                      
                      <div className="flex items-center gap-4">
                        <button className="text-blue-600 text-[10px] font-black uppercase tracking-widest hover:text-blue-700 transition-colors">View Details</button>
                        {!notification.isRead && (
                           <button className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${isDark ? 'text-gray-600 hover:text-white' : 'text-slate-400 hover:text-blue-600'}`}>Mark as Read</button>
                        )}
                      </div>
                    </div>

                    <button className={`opacity-0 group-hover:opacity-100 transition-all p-1 rounded-lg ${isDark ? 'text-gray-700 hover:text-gray-400 hover:bg-white/5' : 'text-slate-300 hover:text-slate-600 hover:bg-slate-50'}`}>
                      <MoreVertical size={20} />
                    </button>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center"
                >
                  <div className={`w-20 h-20 border rounded-[32px] flex items-center justify-center mx-auto mb-6 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-700' : 'bg-white border-slate-100 text-slate-200'}`}>
                    <Bell size={32} />
                  </div>
                  <h3 className={`font-bold text-xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>No notifications found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search query.</p>
                  {(filterType !== 'all' || searchQuery !== '') && (
                    <button 
                      onClick={() => { setFilterType('all'); setSearchQuery(''); }}
                      className="mt-6 text-blue-500 font-bold hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="h-20" /> {/* Extra spacing at bottom */}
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

const NotificationIcon: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case 'success': return <Check size={24} className="text-green-500" />;
    case 'warning': return <AlertTriangle size={24} className="text-yellow-500" />;
    default: return <Info size={24} className="text-blue-500" />;
  }
};

export default NotificationsPage;