
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  X, 
  ShieldAlert, 
  UserCog, 
  LayoutDashboard, 
  FileText, 
  Search, 
  History, 
  User,
  Grid,
  Wallet,
  Users,
  BarChart3,
  Settings
} from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { AdminTab } from '../types';

interface SidebarProps {
  onNavClick?: (id: string) => void;
  onAdminNavClick?: (tab: AdminTab) => void;
  activeId?: string;
  activeAdminTab?: AdminTab;
  onClose?: () => void;
  theme?: 'light' | 'dark';
  userRole?: 'student' | 'admin';
  onToggleRole?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onNavClick, 
  onAdminNavClick,
  activeId, 
  activeAdminTab,
  onClose, 
  theme = 'dark', 
  userRole = 'student', 
  onToggleRole 
}) => {
  const isDark = theme === 'dark';
  const isAdmin = userRole === 'admin';

  const ADMIN_NAV_ITEMS = [
    { id: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'Category Management', icon: <Grid size={18} /> },
    { id: 'Payout Settings', icon: <Wallet size={18} /> },
    { id: 'User Management', icon: <Users size={18} /> },
    { id: 'Revenue Reports', icon: <BarChart3 size={18} /> },
    { id: 'Settings', icon: <Settings size={18} /> },
  ] as const;

  return (
    <aside className={`w-64 lg:w-72 flex-shrink-0 border-r flex flex-col h-full sticky top-0 overflow-hidden shadow-2xl z-50 transition-colors duration-300 ${
      isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
    }`}>
      {/* Logo & Mobile Close */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
            <Rocket size={24} fill="white" />
          </div>
          <div>
            <h1 className={`font-bold text-lg leading-tight transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{isAdmin ? 'TestAdmin Pro' : 'ExamMaster'}</h1>
            <p className={`text-[10px] uppercase tracking-wider font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{isAdmin ? 'Platform Control' : 'Mock Test Pro'}</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className={`lg:hidden p-2 transition-colors ${isDark ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}
        >
          <X size={24} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-4 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {isAdmin ? (
          <div className="mb-6 space-y-1">
            <p className={`px-4 text-[10px] font-black uppercase tracking-widest mb-4 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Admin Menu</p>
            {ADMIN_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onAdminNavClick?.(item.id as AdminTab)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 ${
                  activeId === 'admin-panel' && activeAdminTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : isDark 
                      ? 'text-gray-400 hover:bg-[#1A212E] hover:text-gray-200' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                <span className={`${activeId === 'admin-panel' && activeAdminTab === item.id ? 'text-white' : isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                  {item.icon}
                </span>
                <span className="font-bold text-sm">{item.id}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            <p className={`px-4 text-[10px] font-black uppercase tracking-widest mb-4 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Learning Menu</p>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick?.(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                  activeId === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : isDark 
                      ? 'text-gray-400 hover:bg-[#1A212E] hover:text-gray-200' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                <span className={`${activeId === item.id ? 'text-white' : isDark ? 'text-gray-400' : 'text-slate-400'}`}>
                  {item.icon}
                </span>
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Role Toggle */}
      <div className="px-6 py-4">
         <button 
          onClick={onToggleRole}
          className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl border-2 border-dashed text-[10px] font-black uppercase tracking-widest transition-all ${
            isDark ? 'border-[#1E2530] text-gray-500 hover:text-blue-500 hover:border-blue-500/50' : 'border-slate-100 text-slate-400 hover:text-blue-600 hover:border-blue-200'
          }`}
         >
           {isAdmin ? <User size={14} /> : <ShieldAlert size={14} />}
           Switch to {isAdmin ? 'Student' : 'Admin'}
         </button>
      </div>

      {/* Footer Branding */}
      <div className={`p-8 mt-auto text-center border-t transition-colors ${isDark ? 'border-[#1E2530]/50' : 'border-slate-100'}`}>
        <p className={`text-[9px] font-bold uppercase tracking-[0.2em] opacity-40 transition-colors ${isDark ? 'text-[#64748B]' : 'text-slate-400'}`}>
          v2.0.0 Enterprise
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
