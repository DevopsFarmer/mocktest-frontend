
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { Play, Clock } from 'lucide-react';
import { LearningProgress } from '../types';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface Props {
  data: LearningProgress;
  onStartExam?: (title: string) => void;
  onViewDetails?: (title: string) => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const LearningCard: React.FC<Props> = ({ data, onStartExam, onViewDetails, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <section className="mt-8 mb-10">
      <h3 className={`text-xl font-bold mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}>Continue Learning</h3>
      <motion.div 
        whileHover={{ scale: 1.005 }}
        className={`border rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-xl transition-colors ${
          isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/20' : 'bg-white border-slate-200 shadow-slate-200/40'
        }`}
      >
        {/* Left Side: Image */}
        <div className="md:w-[40%] h-64 md:h-auto overflow-hidden relative">
          <img src={data.image} alt={data.title} className={`w-full h-full object-cover transition-all duration-700 ${isDark ? 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100' : 'opacity-90 hover:opacity-100'}`} />
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${isDark ? 'to-[#12161E]' : 'to-white'}`}></div>
        </div>

        {/* Right Side: Content */}
        <div className="flex-1 p-8 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-blue-600/10 text-blue-500 text-[10px] font-bold tracking-widest px-3 py-1 rounded-full border border-blue-500/20">
              {data.category}
            </span>
            <div className={`flex items-center gap-1.5 text-xs font-medium ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
              <Clock size={14} />
              Last active {data.lastActive}
            </div>
          </div>

          <h2 className={`text-2xl font-bold mb-3 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{data.title}</h2>
          <p className={`text-sm leading-relaxed mb-8 max-w-lg ${isDark ? 'text-gray-500' : 'text-slate-50'}`}>
            {data.description}
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex justify-between text-xs font-semibold">
              <span className={isDark ? 'text-white' : 'text-slate-900'}>Progress: {data.progress}%</span>
              <span className={isDark ? 'text-gray-500' : 'text-slate-400'}>{data.questionsRemaining} questions remaining</span>
            </div>
            <div className={`h-2 w-full rounded-full overflow-hidden ${isDark ? 'bg-[#1E2530]' : 'bg-slate-100'}`}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${data.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-blue-600"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onStartExam?.(data.title)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-2xl transition-colors shadow-lg shadow-blue-600/20"
            >
              <Play size={18} fill="white" />
              Resume Test
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onViewDetails?.(data.title)}
              className={`font-semibold px-8 py-3.5 rounded-2xl border transition-colors ${
                isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-gray-800' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              View Details
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default LearningCard;
