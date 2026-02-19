
import React, { useState, useEffect } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, User, Mail, Phone, MapPin, Camera, 
  Shield, Bell, Settings, LogOut, ChevronRight, X, Save 
} from 'lucide-react';
import { USER_PROFILE } from '../constants';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface ProfilePageProps {
  onBack: () => void;
  onLogout?: () => void;
  onNavigate?: (id: string) => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack, onLogout, onNavigate, theme = 'dark' }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ...USER_PROFILE });
  const isDark = theme === 'dark';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would sync this with a backend or global state
    console.log('Saved Profile:', formData);
    setIsEditModalOpen(false);
  };

  return (
    <div className={`flex flex-col h-screen overflow-hidden transition-colors ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
      <main className="flex-1 overflow-y-auto p-4 sm:p-10 custom-scrollbar relative">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className={`text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>My Profile</h1>
          </div>

          {/* Profile Hero Card */}
          <div className={`border rounded-[32px] p-8 mb-8 relative overflow-hidden group transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/40'}`}>
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="relative">
                <div className={`w-32 h-32 rounded-full overflow-hidden border-4 transition-colors ${isDark ? 'border-[#1E2530] group-hover:border-blue-500/50' : 'border-slate-50 group-hover:border-blue-600/20'}`}>
                  <img src={formData.avatar} alt={formData.name} className="w-full h-full object-cover" />
                </div>
                <button className={`absolute bottom-1 right-1 w-9 h-9 bg-blue-600 rounded-full border-4 flex items-center justify-center text-white hover:bg-blue-700 transition-colors ${isDark ? 'border-[#12161E]' : 'border-white'}`}>
                  <Camera size={14} />
                </button>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                  <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{formData.name}</h2>
                </div>
                <p className={`${isDark ? 'text-gray-500' : 'text-slate-400'} text-sm mb-6 font-medium`}>Member since {formData.memberSince}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-2.5 rounded-xl text-xs transition-colors shadow-lg shadow-blue-600/20"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>

              <div className="hidden lg:grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-2xl border w-32 text-center transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-200'}`}>
                  <p className="text-blue-500 font-black text-xl">12</p>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Tests</p>
                </div>
                <div className={`p-4 rounded-2xl border w-32 text-center transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-slate-50 border-slate-200'}`}>
                  <p className="text-green-500 font-black text-xl">84%</p>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Avg Score</p>
                </div>
              </div>
            </div>
            
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          </div>

          {/* Grid Information Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Personal Details */}
            <div className="lg:col-span-2 space-y-8">
              <div className={`border rounded-[32px] p-8 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className={`flex items-center gap-3 mb-8 pb-4 border-b ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                  <User className="text-blue-500" size={20} />
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Personal Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                  <InfoItem label="Full Name" value={formData.name} theme={theme} />
                  <InfoItem label="Gender" value={formData.gender} theme={theme} />
                  <InfoItem label="Date of Birth" value={formData.dob} theme={theme} />
                  <InfoItem label="Nationality" value="American" theme={theme} />
                </div>
              </div>

              <div className={`border rounded-[32px] p-8 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className={`flex items-center gap-3 mb-8 pb-4 border-b ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                  <MapPin className="text-blue-500" size={20} />
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Address & Location</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                  <div className="col-span-1 md:col-span-2">
                    <InfoItem label="Full Address" value={formData.address} theme={theme} />
                  </div>
                  <InfoItem label="City" value={formData.city} theme={theme} />
                  <InfoItem label="Country" value={formData.country} theme={theme} />
                  <InfoItem label="Zip Code" value={formData.zipCode} theme={theme} />
                </div>
              </div>
            </div>

            {/* Side Information */}
            <div className="space-y-8">
              <div className={`border rounded-[32px] p-8 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className={`flex items-center gap-3 mb-8 pb-4 border-b ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                  <Phone className="text-blue-500" size={20} />
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Contact</h3>
                </div>
                <div className="space-y-8">
                  <InfoItem label="Email Address" value={formData.email} icon={<Mail size={14} className={isDark ? 'text-gray-600' : 'text-slate-300'} />} theme={theme} />
                  <InfoItem label="Mobile Number" value={formData.mobile} icon={<Phone size={14} className={isDark ? 'text-gray-600' : 'text-slate-300'} />} theme={theme} />
                </div>
              </div>

              {/* Account Control Card */}
              <div className={`border rounded-[32px] p-8 space-y-4 transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
                <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Account Settings</h3>
                
                <button 
                  onClick={() => onNavigate?.('settings')}
                  className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl border transition-all group ${
                    isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-[#1E2530]' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-100'
                  }`}
                >
                  <Settings size={18} className="text-blue-500 group-hover:rotate-45 transition-transform" />
                  Settings
                </button>

                <button 
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold rounded-2xl border border-red-500/20 transition-all"
                >
                  <LogOut size={18} />
                  Sign Out of Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-2xl border rounded-[40px] shadow-2xl overflow-hidden flex flex-col transition-colors ${
                isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'
              }`}
            >
              <div className={`p-8 border-b flex items-center justify-between ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                <div>
                  <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Edit Profile</h2>
                  <p className={`${isDark ? 'text-gray-500' : 'text-slate-400'} text-sm`}>Update your personal and contact details</p>
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                    isDark ? 'bg-[#1A212E] border-[#1E2530] text-gray-500 hover:text-white' : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar max-h-[70vh]">
                <form id="edit-profile-form" onSubmit={handleSave} className="space-y-8">
                  {/* Basic Info */}
                  <div className="space-y-6">
                    <h3 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest px-1">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormGroup label="Full Name" name="name" value={formData.name} onChange={handleInputChange} theme={theme} />
                      <FormGroup label="Gender" name="gender" value={formData.gender} onChange={handleInputChange} theme={theme} />
                      <FormGroup label="Date of Birth" name="dob" value={formData.dob} onChange={handleInputChange} theme={theme} />
                      <div className="space-y-2">
                        <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Member Since</label>
                        <input 
                          type="text" 
                          disabled 
                          value={formData.memberSince} 
                          className={`w-full border rounded-2xl py-3.5 px-4 text-sm cursor-not-allowed transition-colors ${
                            isDark ? 'bg-[#0B0E14] border-[#1E2530] text-gray-600' : 'bg-slate-50 border-slate-100 text-slate-400'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-6">
                    <h3 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest px-1">Contact Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormGroup label="Email Address" name="email" value={formData.email} onChange={handleInputChange} theme={theme} />
                      <FormGroup label="Mobile Number" name="mobile" value={formData.mobile} onChange={handleInputChange} theme={theme} />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="space-y-6">
                    <h3 className="text-blue-500 text-[10px] font-bold uppercase tracking-widest px-1">Address & Location</h3>
                    <div className="space-y-6">
                      <FormGroup label="Full Address" name="address" value={formData.address} onChange={handleInputChange} theme={theme} />
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FormGroup label="City" name="city" value={formData.city} onChange={handleInputChange} theme={theme} />
                        <FormGroup label="Country" name="country" value={formData.country} onChange={handleInputChange} theme={theme} />
                        <FormGroup label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleInputChange} theme={theme} />
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              <div className={`p-8 border-t flex items-center justify-end gap-4 transition-colors ${
                isDark ? 'bg-[#1A212E] border-[#1E2530]' : 'bg-slate-50 border-slate-100'
              }`}>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className={`px-8 py-3 rounded-2xl text-sm font-bold transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  form="edit-profile-form"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-3 rounded-2xl text-sm shadow-xl shadow-blue-600/20 transition-all flex items-center gap-2"
                >
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FormGroup: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, theme?: 'light' | 'dark' }> = ({ label, name, value, onChange, theme = 'dark' }) => (
  <div className="space-y-2">
    <label className={`text-[10px] font-bold uppercase tracking-widest px-1 ${theme === 'dark' ? 'text-gray-500' : 'text-slate-400'}`}>{label}</label>
    <input 
      type="text" 
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full border rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all ${
        theme === 'dark' ? 'bg-[#0B0E14] border-[#1E2530] text-gray-200' : 'bg-white border-slate-200 text-slate-900'
      }`}
    />
  </div>
);

const InfoItem: React.FC<{ label: string; value: string; icon?: React.ReactNode, theme?: 'light' | 'dark' }> = ({ label, value, icon, theme = 'dark' }) => (
  <div className="space-y-1.5">
    <p className={`text-[10px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-gray-500' : 'text-slate-400'}`}>{label}</p>
    <div className="flex items-center gap-2">
      {icon}
      <p className={`font-bold text-base ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{value}</p>
    </div>
  </div>
);

export default ProfilePage;
