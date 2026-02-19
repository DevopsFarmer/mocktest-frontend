
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { ArrowLeft, MessageSquare, Mail, Phone, ExternalLink, Send } from 'lucide-react';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface SupportPageProps {
  onBack: () => void;
  theme?: 'light' | 'dark';
}

const SupportPage: React.FC<SupportPageProps> = ({ onBack, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-screen overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main className="flex-1 overflow-y-auto p-6 sm:p-12 custom-scrollbar">
        <div className="max-w-5xl mx-auto">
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
              <h1 className={`text-3xl font-bold tracking-tight transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Help & Support</h1>
              <p className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>We're here to help you achieve your goals</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              <ContactCard 
                icon={<MessageSquare className="text-blue-500" />} 
                title="Live Chat" 
                desc="Speak with an expert right now."
                cta="Start Chat"
                theme={theme}
              />
              <ContactCard 
                icon={<Mail className="text-purple-500" />} 
                title="Email Support" 
                desc="Get a response within 24 hours."
                cta="Send Email"
                theme={theme}
              />
              <ContactCard 
                icon={<Phone className="text-green-500" />} 
                title="Phone Support" 
                desc="Available Mon-Fri, 9am - 5pm EST."
                cta="Call Us"
                theme={theme}
              />
              <div className={`border rounded-3xl p-6 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
                <h4 className={`font-bold text-sm mb-4 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Quick Links</h4>
                <div className="space-y-3">
                  <a href="#" className={`flex items-center justify-between text-xs font-medium transition-colors ${isDark ? 'text-gray-500 hover:text-blue-500' : 'text-slate-400 hover:text-blue-600'}`}>
                    Privacy Policy <ExternalLink size={12} />
                  </a>
                  <a href="#" className={`flex items-center justify-between text-xs font-medium transition-colors ${isDark ? 'text-gray-500 hover:text-blue-500' : 'text-slate-400 hover:text-blue-600'}`}>
                    Refund Policy <ExternalLink size={12} />
                  </a>
                  <a href="#" className={`flex items-center justify-between text-xs font-medium transition-colors ${isDark ? 'text-gray-500 hover:text-blue-500' : 'text-slate-400 hover:text-blue-600'}`}>
                    API Documentation <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>

            {/* Ticket Form */}
            <div className="lg:col-span-2">
              <div className={`border rounded-[32px] p-8 shadow-xl transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530] shadow-black/20' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
                <h3 className={`text-xl font-bold mb-2 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Submit a Ticket</h3>
                <p className={`text-sm mb-8 transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Can't find what you're looking for? Let us know.</p>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Subject</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Test technical issue" 
                        className={`w-full border rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all ${
                          isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Category</label>
                      <select className={`w-full border rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all appearance-none ${
                        isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}>
                        <option>Technical Problem</option>
                        <option>Billing Question</option>
                        <option>Course Inquiry</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Detailed Description</label>
                    <textarea 
                      rows={5}
                      placeholder="Please provide as much detail as possible..." 
                      className={`w-full border rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all resize-none ${
                        isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    ></textarea>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 transition-all"
                  >
                    <Send size={18} />
                    Submit Request
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const ContactCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; cta: string, theme: 'light' | 'dark' }> = ({ icon, title, desc, cta, theme }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`border rounded-[32px] p-6 transition-all group ${
      isDark ? 'bg-[#12161E] border-[#1E2530] hover:border-blue-500/30' : 'bg-white border-slate-200 shadow-sm hover:border-blue-100'
    }`}>
      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-all ${
        isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-100'
      }`}>
        {icon}
      </div>
      <h4 className={`font-bold mb-1 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
      <p className={`text-xs mb-6 font-medium transition-colors ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>{desc}</p>
      <button className="text-blue-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:text-blue-600 transition-colors">
        {cta} <ExternalLink size={12} />
      </button>
    </div>
  );
}

export default SupportPage;
