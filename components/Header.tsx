
import React, { useState, useRef, useEffect } from 'react';
import { Bell, HelpCircle, FileText, Check, Info, AlertTriangle, Menu } from 'lucide-react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { USER_PROFILE } from '../constants';
import { AppNotification } from '../types';

const motion = motionBase as any;

interface HeaderProps {
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onViewAll: () => void;
  onNotificationClick: (id: string) => void;
  onProfileClick?: () => void;
  onSupportClick?: () => void;
  onGuidelinesClick?: () => void;
  onMenuClick?: () => void;
  title?: string;
  theme?: 'light' | 'dark';
}

const Header: React.FC<HeaderProps> = ({ 
  notifications, 
  onMarkAllAsRead, 
  onClearAll,
  onViewAll, 
  onNotificationClick,
  onProfileClick, 
  onSupportClick, 
  onGuidelinesClick,
  onMenuClick,
  title = "Dashboard",
  theme = 'dark'
}) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    if (isNotificationsOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationsOpen]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 sm:h-20 flex items-center justify-between px-4 sm:px-8 bg-transparent relative z-40 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className={`lg:hidden p-2 border rounded-xl transition-colors ${
            isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
          }`}
        >
          <Menu size={20} />
        </button>
        {title && (
          <h2 className={`text-sm sm:text-lg font-bold whitespace-nowrap hidden sm:block transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h2>
        )}
      </div>
      
      {/* Spacer to keep right-side items aligned since search is removed */}
      <div className="flex-1"></div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="hidden lg:flex items-center gap-6">
          <button onClick={onSupportClick} className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isDark ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-blue-600'}`}>
            <HelpCircle size={16} />
            Help
          </button>
          <button onClick={onGuidelinesClick} className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isDark ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-blue-600'}`}>
            <FileText size={16} />
            Rules
          </button>
        </div>
        
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
              isNotificationsOpen 
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                : isDark 
                  ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-blue-500' 
                  : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 shadow-sm'
            }`}
          >
            <Bell size={18} />
          </button>
          {unreadCount > 0 && (
            <span className={`absolute top-2.5 right-2.5 w-2 h-2 rounded-full border-2 ${isDark ? 'bg-red-500 border-[#0B0E14]' : 'bg-red-500 border-white'}`}></span>
          )}

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className={`absolute top-full right-0 mt-4 w-[calc(100vw-2rem)] sm:w-96 border rounded-[24px] shadow-2xl z-50 overflow-hidden ${
                  isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
                }`}
              >
                <div className={`p-5 border-b flex items-center justify-between ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                  <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Notifications</h3>
                  <button onClick={onMarkAllAsRead} className="text-blue-600 text-[10px] font-bold uppercase tracking-widest hover:text-blue-700">Mark all read</button>
                </div>
                <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                  {notifications.length > 0 ? (
                    notifications.map((n) => <NotificationItem key={n.id} notification={n} onClick={() => onNotificationClick(n.id)} theme={theme} />)
                  ) : (
                    <div className="p-10 text-center text-slate-400 text-sm font-medium">No new alerts</div>
                  )}
                </div>
                <div className={`flex border-t overflow-hidden ${isDark ? 'bg-[#1A212E] border-[#1E2530]' : 'bg-slate-50 border-slate-100'}`}>
                  <button onClick={() => { setIsNotificationsOpen(false); onViewAll(); }} className={`flex-1 py-4 text-[10px] font-bold uppercase tracking-widest border-r transition-colors ${isDark ? 'text-gray-400 border-[#1E2530] hover:text-white' : 'text-slate-500 border-slate-200 hover:text-blue-600'}`}>View All</button>
                  <button onClick={() => { setIsNotificationsOpen(false); onClearAll(); }} className={`flex-1 py-4 text-[10px] font-bold uppercase tracking-widest transition-colors ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-slate-500 hover:text-red-600'}`}>Clear</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button onClick={onProfileClick} className="flex items-center group relative">
          <img src={USER_PROFILE.avatar} alt="User" className={`w-10 h-10 rounded-full border-2 transition-all object-cover ${isDark ? 'border-gray-700 group-hover:border-blue-500' : 'border-slate-200 group-hover:border-blue-600 shadow-sm'}`} />
        </button>
      </div>
    </header>
  );
};

const NotificationItem: React.FC<{ notification: AppNotification; onClick?: () => void; theme: 'light' | 'dark' }> = ({ notification, onClick, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div onClick={onClick} className={`p-4 transition-colors cursor-pointer group flex items-start gap-4 ${
      !notification.isRead 
        ? isDark ? 'bg-blue-500/5' : 'bg-blue-50/50' 
        : isDark ? 'opacity-60 hover:bg-[#1A212E]' : 'opacity-70 hover:bg-slate-50'
    }`}>
      <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
        notification.type === 'success' ? 'bg-green-500/10' : 
        notification.type === 'warning' ? 'bg-yellow-500/10' : 'bg-blue-500/10'
      }`}>
        {notification.type === 'success' ? <Check size={14} className="text-green-500" /> : 
         notification.type === 'warning' ? <AlertTriangle size={14} className="text-yellow-500" /> : 
         <Info size={14} className="text-blue-500" />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-bold truncate mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{notification.title}</h4>
        <p className={`text-[11px] line-clamp-2 leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>{notification.description}</p>
      </div>
    </div>
  );
};

export default Header;
