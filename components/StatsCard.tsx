
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { ClipboardList, BarChart3, Clock, Star, TrendingUp, TrendingDown } from 'lucide-react';
import { StatData } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface Props {
  stat: StatData;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const StatsCard: React.FC<Props> = ({ stat, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  const getIcon = (iconName: string) => {
    const props = { size: 20, className: "text-blue-400" };
    switch (iconName) {
      case 'clipboard-list': return <ClipboardList {...props} />;
      case 'bar-chart': return <BarChart3 {...props} />;
      case 'clock': return <Clock {...props} />;
      case 'star': return <Star className="text-green-400" size={20} />;
      default: return <ClipboardList {...props} />;
    }
  };

  const isGreen = stat.id === '4'; // Rank is green in design

  return (
    <motion.div 
      whileHover={{ y: -4, backgroundColor: isDark ? '#1A212E' : '#F1F5F9' }}
      className={`rounded-2xl p-5 flex items-center gap-4 cursor-default border transition-colors duration-300 ${
        isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isGreen ? 'bg-green-500/10' : 'bg-blue-500/10'}`}>
        {getIcon(stat.icon)}
      </div>
      
      <div className="flex-1">
        <p className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${isDark ? 'text-[#64748B]' : 'text-slate-400'}`}>{stat.label}</p>
        <div className="flex items-end gap-3">
          <h3 className={`text-2xl font-bold leading-none ${isDark ? 'text-white' : 'text-slate-900'}`}>{stat.value}</h3>
          <div className={`flex items-center gap-0.5 text-[10px] font-bold pb-0.5 ${stat.isPositive ? 'text-green-500' : 'text-green-500'}`}>
            {stat.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {stat.delta}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
