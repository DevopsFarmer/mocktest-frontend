
import React from 'react';
import { motion as motionBase } from 'framer-motion';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface WelcomeBannerProps {
  onReviewClick?: () => void;
}

const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ onReviewClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-gradient-to-r from-[#2157FF] to-[#3B82F6] rounded-3xl p-8 mb-8 flex items-center justify-between shadow-lg shadow-blue-900/20"
    >
      <div className="relative z-10 max-w-2xl">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back, Alex! 👋</h1>
        <p className="text-blue-100 text-base leading-relaxed opacity-90">
          You've mastered 4 new topics this week. You're in the top 10% of 
          global learners! Keep up the momentum.
        </p>
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReviewClick}
        className="relative z-10 bg-white text-blue-600 font-bold px-8 py-3.5 rounded-2xl shadow-xl shadow-black/10 transition-colors hover:bg-gray-50"
      >
        Review Performance
      </motion.button>

      {/* Decorative Orbs */}
      <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-30px] left-[-30px] w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>
    </motion.div>
  );
};

export default WelcomeBanner;
