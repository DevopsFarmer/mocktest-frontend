
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { Clock, Star, FileText, CheckCircle2 } from 'lucide-react';
import { RecommendedTest } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface Props {
  data: RecommendedTest;
  onStartExam?: (title: string) => void;
  onEnrollClick?: () => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const RecommendationCard: React.FC<Props> = ({ data, onStartExam, onEnrollClick, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`border rounded-3xl overflow-hidden flex flex-col h-full group transition-all duration-300 ${
        isDark ? 'bg-[#12161E] border-[#1E2530] hover:shadow-blue-900/10' : 'bg-white border-slate-200 hover:shadow-slate-200/50'
      } hover:shadow-2xl`}
    >
      {/* Thumbnail Area */}
      <div className="relative h-48 overflow-hidden">
        <img src={data.image} alt={data.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        {data.price && (
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/10">
            {data.price}
          </div>
        )}
        {data.isOwned && (
          <div className="absolute top-4 right-4 bg-green-500/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-green-400/20">
            <CheckCircle2 size={12} />
            OWNED
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        <p className={`text-[10px] font-bold tracking-widest uppercase mb-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{data.category}</p>
        <h4 className={`font-bold text-lg mb-4 line-clamp-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{data.title}</h4>
        
        <div className="flex items-center gap-5 text-gray-500 text-xs font-medium mb-6 mt-auto">
          <div className="flex items-center gap-2">
            <FileText size={16} className={isDark ? 'text-gray-600' : 'text-slate-300'} />
            {data.questions} Questions
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className={isDark ? 'text-gray-600' : 'text-slate-300'} />
            {data.duration} Mins
          </div>
        </div>

        <div className={`flex items-center justify-end mt-auto pt-4 border-t ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => data.isOwned ? onStartExam?.(data.title) : onEnrollClick?.()}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
              data.isOwned 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-transparent text-blue-500 border border-blue-500/20 hover:bg-blue-500/5'
            }`}
          >
            {data.isOwned ? 'Take Test' : 'Enroll Now'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default RecommendationCard;
