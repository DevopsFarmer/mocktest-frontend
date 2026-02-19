
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { ArrowLeft, BookOpen, ShieldCheck, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface GuidelinesPageProps {
  onBack: () => void;
  theme?: 'light' | 'dark';
}

const GuidelinesPage: React.FC<GuidelinesPageProps> = ({ onBack, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  const sections = [
    {
      title: "Platform Conduct",
      icon: <ShieldCheck className="text-blue-500" />,
      content: [
        "Users must maintain a professional demeanor in all community discussions.",
        "Any form of harassment or bullying will result in immediate account suspension.",
        "Do not share account credentials with anyone. One account per user.",
      ]
    },
    {
      title: "Mock Test Rules",
      icon: <Zap className="text-yellow-500" />,
      content: [
        "Ensure a stable internet connection before starting a timed test.",
        "Once a test starts, the timer cannot be paused unless specified.",
        "Tab switching or window resizing may flag the test for review in proctored exams.",
      ]
    },
    {
      title: "Performance & Analytics",
      icon: <BookOpen className="text-green-500" />,
      content: [
        "Detailed analytics are generated within 5 minutes of test completion.",
        "Percentile rankings are updated daily at midnight (UTC).",
        "Historical data for free tests is kept for 90 days; premium accounts have lifetime access.",
      ]
    }
  ];

  return (
    <div className={`flex flex-col h-screen overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main className="flex-1 overflow-y-auto p-6 sm:p-12 custom-scrollbar">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-6 mb-12">
            <button 
              onClick={onBack}
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all group ${
                isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white hover:border-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm'
              }`}
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div>
              <h1 className={`text-3xl font-bold tracking-tight transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Platform Guidelines</h1>
              <p className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Your guide to success on ExamMaster</p>
            </div>
          </div>

          <div className="space-y-8">
            {sections.map((section, idx) => (
              <motion.div 
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`border rounded-[32px] p-8 shadow-xl transition-all ${
                  isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/20' : 'bg-white border-slate-200 shadow-slate-200/40'
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors ${
                    isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'
                  }`}>
                    {section.icon}
                  </div>
                  <h3 className={`text-xl font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{section.title}</h3>
                </div>
                <div className="space-y-4">
                  {section.content.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="mt-1.5 flex-shrink-0">
                        <CheckCircle2 size={16} className="text-blue-600 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className={`text-sm leading-relaxed transition-colors ${
                        isDark ? 'text-gray-400 group-hover:text-gray-200' : 'text-slate-500 group-hover:text-slate-900'
                      }`}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`border rounded-[32px] p-8 flex items-center gap-6 transition-all ${
                isDark ? 'bg-blue-600/10 border-blue-500/20' : 'bg-blue-50 border-blue-100 shadow-sm'
              }`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                isDark ? 'bg-blue-600/20' : 'bg-white shadow-sm border border-blue-100'
              }`}>
                <AlertCircle className="text-blue-500" size={24} />
              </div>
              <div>
                <h4 className={`font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Still have questions?</h4>
                <p className={`text-sm transition-colors ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  If any policy is unclear, please reach out to our support team for clarification.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GuidelinesPage;
