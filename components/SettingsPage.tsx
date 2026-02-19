
import React, { useState } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Moon, 
  Sun, 
  Shield, 
  Bell, 
  User, 
  Lock, 
  Eye, 
  Globe, 
  CreditCard, 
  ArrowLeft,
  Check,
  ChevronRight,
  X,
  LockKeyhole,
  EyeOff
} from 'lucide-react';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface SettingsPageProps {
  theme: 'light' | 'dark';
  onThemeToggle: (theme: 'light' | 'dark') => void;
  onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ theme, onThemeToggle, onBack }) => {
  const [activeSection, setActiveSection] = useState<'appearance' | 'security'>('appearance');
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [successMessage, setSuccessMessage] = useState(false);

  const containerBg = theme === 'dark' ? 'bg-[#12161E]' : 'bg-white shadow-sm';
  const borderCol = theme === 'dark' ? 'border-[#1E2530]' : 'border-gray-100';
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const textSecondary = theme === 'dark' ? 'text-gray-500' : 'text-gray-500';

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) {
      alert("New passwords do not match!");
      return;
    }
    // Simulate API call
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
      setIsPasswordModalOpen(false);
      setPasswordForm({ current: '', new: '', confirm: '' });
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <main className="flex-1 overflow-y-auto p-4 sm:p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-6 mb-12">
            <button 
              onClick={onBack}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all group ${
                theme === 'dark' ? 'bg-[#12161E] border border-[#1E2530] text-gray-400 hover:text-white' : 'bg-white border border-gray-200 text-gray-500 hover:text-blue-600 shadow-sm'
              }`}
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div>
              <h1 className={`text-3xl font-bold tracking-tight ${textPrimary}`}>Settings</h1>
              <p className={`${textSecondary} text-sm font-medium`}>Customize your preferences and platform experience</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Nav Sidebar */}
            <div className="lg:col-span-1 space-y-2">
              <SettingsNav 
                icon={<Sun size={18} />} 
                label="Appearance" 
                active={activeSection === 'appearance'} 
                onClick={() => setActiveSection('appearance')} 
                theme={theme}
              />
              <SettingsNav 
                icon={<Shield size={18} />} 
                label="Security" 
                active={activeSection === 'security'} 
                onClick={() => setActiveSection('security')} 
                theme={theme}
              />
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              
              {activeSection === 'appearance' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${containerBg} border ${borderCol} rounded-[32px] p-8`}
                >
                  <SectionTitle title="Theme & Appearance" icon={<Sun className="text-blue-500" size={20} />} theme={theme} />
                  <p className={`${textSecondary} text-sm mb-10`}>Choose how the platform looks for you. Light mode is easier on eyes in daylight, while Dark mode is better for night study.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ThemeCard 
                      label="Light" 
                      active={theme === 'light'} 
                      onClick={() => onThemeToggle('light')} 
                      previewColor="bg-gray-100"
                      icon={<Sun size={24} />}
                      currentTheme={theme}
                    />
                    <ThemeCard 
                      label="Dark" 
                      active={theme === 'dark'} 
                      onClick={() => onThemeToggle('dark')} 
                      previewColor="bg-[#0B0E14]"
                      icon={<Moon size={24} />}
                      currentTheme={theme}
                    />
                  </div>
                </motion.div>
              )}

              {activeSection === 'security' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${containerBg} border ${borderCol} rounded-[32px] p-8`}
                >
                  <SectionTitle title="Security & Privacy" icon={<Shield className="text-blue-500" size={20} />} theme={theme} />
                  <div className="space-y-4">
                    <SettingsActionRow 
                      label="Change Password" 
                      icon={<Lock size={16} />} 
                      theme={theme} 
                      onClick={() => setIsPasswordModalOpen(true)}
                    />
                    <SettingsActionRow label="Privacy Policy" icon={<Eye size={16} />} theme={theme} />
                  </div>
                </motion.div>
              )}

            </div>
          </div>
        </div>
      </main>

      {/* Change Password Modal */}
      <AnimatePresence>
        {isPasswordModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPasswordModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-md border rounded-[40px] shadow-2xl overflow-hidden flex flex-col transition-colors ${
                theme === 'dark' ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}
            >
              <div className={`p-8 border-b flex items-center justify-between ${theme === 'dark' ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                <div>
                  <h2 className={`text-2xl font-bold ${textPrimary}`}>Change Password</h2>
                  <p className={`${textSecondary} text-sm`}>Security update for your account</p>
                </div>
                <button 
                  onClick={() => setIsPasswordModalOpen(false)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                    theme === 'dark' ? 'bg-[#1A212E] border-[#1E2530] text-gray-500 hover:text-white' : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                {successMessage ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500">
                      <Check size={32} strokeWidth={3} />
                    </div>
                    <h3 className={`text-xl font-bold ${textPrimary}`}>Password Updated!</h3>
                    <p className={`${textSecondary} text-sm`}>Your new password has been saved successfully.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${textSecondary}`}>Current Password</label>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          required
                          value={passwordForm.current}
                          onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                          className={`w-full border rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all ${
                            theme === 'dark' ? 'bg-[#0B0E14] border-[#1E2530] text-gray-200' : 'bg-white border-slate-200 text-slate-900'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${textSecondary}`}>New Password</label>
                      <input 
                        type={showPassword ? "text" : "password"} 
                        required
                        value={passwordForm.new}
                        onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                        className={`w-full border rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all ${
                          theme === 'dark' ? 'bg-[#0B0E14] border-[#1E2530] text-gray-200' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${textSecondary}`}>Confirm New Password</label>
                      <input 
                        type={showPassword ? "text" : "password"} 
                        required
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                        className={`w-full border rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all ${
                          theme === 'dark' ? 'bg-[#0B0E14] border-[#1E2530] text-gray-200' : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-blue-500 transition-colors ${textSecondary}`}
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      {showPassword ? 'Hide' : 'Show'} Passwords
                    </button>

                    <button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl text-sm shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-2 mt-4"
                    >
                      <LockKeyhole size={18} />
                      Update Password
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SettingsNav: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void, theme: string }> = ({ icon, label, active, onClick, theme }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
        : theme === 'dark' ? 'text-gray-500 hover:bg-[#12161E] hover:text-gray-200' : 'text-gray-500 hover:bg-white hover:text-blue-600 hover:shadow-sm'
    }`}
  >
    {icon}
    <span className="font-bold text-sm">{label}</span>
  </button>
);

const SectionTitle: React.FC<{ title: string, icon: React.ReactNode, theme: string }> = ({ title, icon, theme }) => (
  <div className="flex items-center gap-4 mb-8">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme === 'dark' ? 'bg-blue-600/10' : 'bg-blue-50'}`}>
      {icon}
    </div>
    <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
  </div>
);

const ThemeCard: React.FC<{ label: string, active: boolean, onClick: () => void, previewColor: string, icon: React.ReactNode, currentTheme: string }> = ({ label, active, onClick, previewColor, icon, currentTheme }) => (
  <button 
    onClick={onClick}
    className={`p-6 rounded-[24px] border-2 transition-all flex flex-col items-center gap-4 group ${
      active 
        ? 'border-blue-600 bg-blue-600/5 shadow-xl shadow-blue-600/10' 
        : currentTheme === 'dark' ? 'border-[#1E2530] bg-[#0B0E14] hover:border-gray-700' : 'border-gray-100 bg-gray-50 hover:border-blue-200'
    }`}
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${active ? 'bg-blue-600 text-white' : 'bg-gray-400/10 text-gray-500'}`}>
      {icon}
    </div>
    <div className="text-center">
      <span className={`font-black text-sm uppercase tracking-widest ${active ? 'text-blue-600' : 'text-gray-500'}`}>{label}</span>
    </div>
    <div className={`h-24 w-full rounded-xl mt-2 overflow-hidden border ${currentTheme === 'dark' ? 'border-gray-800' : 'border-gray-200'} ${previewColor}`}>
       {/* Mock UI Preview */}
       <div className="p-2 space-y-1">
          <div className={`h-1.5 w-8 rounded ${active ? 'bg-blue-500/40' : 'bg-gray-500/20'}`}></div>
          <div className={`h-1 w-12 rounded ${active ? 'bg-blue-500/20' : 'bg-gray-500/10'}`}></div>
          <div className="grid grid-cols-2 gap-1 mt-2">
            <div className={`h-6 rounded ${active ? 'bg-blue-500/10' : 'bg-gray-500/5'}`}></div>
            <div className={`h-6 rounded ${active ? 'bg-blue-500/10' : 'bg-gray-500/5'}`}></div>
          </div>
       </div>
    </div>
  </button>
);

const SettingsActionRow: React.FC<{ label: string, icon: React.ReactNode, badge?: string, theme: string, onClick?: () => void }> = ({ label, icon, badge, theme, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all group ${
    theme === 'dark' ? 'bg-[#0B0E14] border border-[#1E2530] hover:bg-[#1A212E]' : 'bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-md'
  }`}>
    <div className="flex items-center gap-4">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-[#12161E] text-blue-500' : 'bg-white text-blue-600 shadow-sm'}`}>
        {icon}
      </div>
      <span className={`text-sm font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{label}</span>
      {badge && <span className="bg-green-500/10 text-green-500 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded">{badge}</span>}
    </div>
    <ChevronRight size={16} className="text-gray-600 group-hover:translate-x-1 transition-transform" />
  </button>
);

export default SettingsPage;
