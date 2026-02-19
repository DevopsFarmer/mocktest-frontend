
import React, { useState } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  Search, 
  Bell, 
  CheckCircle2, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  Layout, 
  ArrowLeft,
  CreditCard as CardIcon,
  Smartphone,
  Building2,
  LockKeyhole,
  Check
} from 'lucide-react';
import { TestItem } from '../types';
import { USER_PROFILE } from '../constants';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface CheckoutPageProps {
  test: TestItem;
  onBack: () => void;
  onNavigate?: (id: string) => void;
  // Added theme prop to fix TypeScript error in App.tsx
  theme?: 'light' | 'dark';
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ test, onBack, onNavigate, theme = 'dark' }) => {
  const [activePaymentTab, setActivePaymentTab] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [couponCode, setCouponCode] = useState('');
  const isDark = theme === 'dark';

  const basePrice = 149.00;
  const discount = couponCode.toLowerCase() === 'promo20' ? 29.80 : 29.00;
  const tax = 6.00;
  const totalAmount = basePrice - discount + tax;

  return (
    <div className={`flex flex-col h-full w-full overflow-hidden font-sans transition-colors ${isDark ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900'}`}>
      {/* Navbar */}
      <nav className={`h-16 sm:h-20 border-b flex items-center justify-between px-6 sm:px-10 flex-shrink-0 z-30 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <Layout size={18} fill="white" />
            </div>
            <span className={`font-bold text-xl tracking-tight hidden sm:block ${isDark ? 'text-white' : 'text-slate-900'}`}>MockMaster</span>
          </div>
          <div className={`hidden lg:flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
            <button onClick={() => onNavigate?.('browse')} className="hover:text-blue-500 transition-colors">Browse</button>
            <button onClick={() => onNavigate?.('my-tests')} className="hover:text-blue-500 transition-colors">Library</button>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <button className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all relative ${isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'}`}>
            <Bell size={18} />
            <span className={`absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border ${isDark ? 'border-[#0B0E14]' : 'border-white'}`}></span>
          </button>
          <div className={`w-10 h-10 rounded-full border-2 overflow-hidden cursor-pointer transition-colors ${isDark ? 'border-[#1E2530]' : 'border-slate-200 hover:border-blue-600'}`} onClick={() => onNavigate?.('profile')}>
            <img src={USER_PROFILE.avatar} alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto py-8 sm:py-12 px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-6">
              <button 
                onClick={onBack}
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all group ${
                  isDark ? 'bg-[#12161E] border-[#1E2530] text-gray-400 hover:text-white hover:border-blue-500' : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 shadow-sm'
                }`}
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div>
                <div className={`flex items-center gap-2 text-[10px] font-bold mb-1 uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                  <span className="cursor-pointer hover:text-blue-500" onClick={() => onNavigate?.('dashboard')}>Home</span>
                  <ChevronRight size={10} />
                  <span className="cursor-pointer hover:text-blue-500" onClick={onBack}>Checkout</span>
                  <ChevronRight size={10} />
                  <span className={isDark ? 'text-gray-300' : 'text-slate-900'}>Payment</span>
                </div>
                <h1 className={`text-3xl sm:text-4xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Review & Payment</h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            
            {/* Left Section (Summary) */}
            <div className="lg:col-span-2 space-y-8">
              
              <div className={`border rounded-[40px] p-8 sm:p-10 shadow-2xl relative overflow-hidden group transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200'}`}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex flex-col sm:flex-row items-start gap-10 relative z-10">
                  <div className={`w-full sm:w-48 h-36 rounded-2xl overflow-hidden flex-shrink-0 border shadow-2xl transition-colors ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                    <img src={test.image} alt={test.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-3">Order Details</p>
                    <h3 className={`text-2xl font-black mb-3 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{test.title}</h3>
                    <p className={`text-sm leading-relaxed mb-6 max-w-md font-medium ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>Expert-curated test package for candidates aiming for top-percentile results.</p>
                    <button onClick={onBack} className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-colors ${isDark ? 'text-gray-400 hover:text-blue-500' : 'text-slate-400 hover:text-blue-600'}`}>
                      <ArrowLeft size={14} />
                      Modify Order
                    </button>
                  </div>
                </div>

                <div className={`h-[1px] my-10 ${isDark ? 'bg-[#1E2530]' : 'bg-slate-100'}`}></div>

                <div className="space-y-6 relative z-10">
                  <p className={`text-[10px] font-bold uppercase tracking-widest px-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Highlights</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-12">
                    <CheckoutFeature text="10 Simulation Tests" theme={theme} />
                    <CheckoutFeature text="Detailed Explanations" theme={theme} />
                    <CheckoutFeature text="1 Year Premium Access" theme={theme} />
                    <CheckoutFeature text="Performance Analysis" theme={theme} />
                  </div>
                </div>
              </div>

              {/* Trust Bar */}
              <div className={`border rounded-[28px] p-8 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-4 transition-colors ${isDark ? 'bg-blue-600/5 border-blue-500/10 shadow-inner' : 'bg-slate-50 border-slate-100'}`}>
                <TrustIndicator icon={<Lock size={16} />} text="AES-256 SECURED" />
                <div className={`hidden md:block h-6 w-[1px] ${isDark ? 'bg-blue-500/20' : 'bg-slate-200'}`}></div>
                <TrustIndicator icon={<ShieldCheck size={16} />} text="PCI COMPLIANT" />
                <div className={`hidden md:block h-6 w-[1px] ${isDark ? 'bg-blue-500/20' : 'bg-slate-200'}`}></div>
                <TrustIndicator icon={<CheckCircle2 size={16} />} text="INSTANT ACCESS" />
              </div>

            </div>

            {/* Right Section (Payment Details) */}
            <div className="lg:col-span-1">
              <div className={`border rounded-[40px] p-8 sm:p-10 shadow-2xl sticky top-10 overflow-hidden transition-colors ${isDark ? 'bg-[#12161E] border-[#1E2530]' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}>
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-600/5 blur-3xl rounded-full translate-y-1/2 translate-x-1/2"></div>
                
                <h3 className={`text-xl font-black mb-8 relative z-10 ${isDark ? 'text-white' : 'text-slate-900'}`}>Payment Summary</h3>
                
                <div className="space-y-4 mb-10 relative z-10">
                  <PricingItem label="Base Price" value={`$${basePrice.toFixed(2)}`} theme={theme} />
                  <PricingItem label="Discount" value={`-$${discount.toFixed(2)}`} isPositive theme={theme} />
                  <PricingItem label="Processing Tax" value={`$${tax.toFixed(2)}`} theme={theme} />
                  <div className={`h-[1px] my-6 ${isDark ? 'bg-[#1E2530]' : 'bg-slate-100'}`}></div>
                  <div className="flex items-center justify-between">
                    <span className={`font-bold ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Total Pay</span>
                    <span className="text-3xl font-black text-blue-500">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mb-10 relative z-10">
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-3 px-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Promo Code</p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="ENTER CODE" 
                      className={`flex-1 border rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 transition-all uppercase tracking-widest font-bold ${
                        isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white placeholder:text-gray-700' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300'
                      }`}
                    />
                    <button className={`font-bold px-6 py-3 rounded-xl text-xs transition-colors border ${
                      isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-[#1E2530]' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                    }`}>Apply</button>
                  </div>
                </div>

                {/* Payment Tabs */}
                <div className={`flex border-b mb-8 relative z-10 ${isDark ? 'border-[#1E2530]' : 'border-slate-100'}`}>
                  <CheckoutTab label="Card" active={activePaymentTab === 'card'} onClick={() => setActivePaymentTab('card')} />
                  <CheckoutTab label="UPI" active={activePaymentTab === 'upi'} onClick={() => setActivePaymentTab('upi')} />
                  <CheckoutTab label="Bank" active={activePaymentTab === 'netbanking'} onClick={() => setActivePaymentTab('netbanking')} />
                </div>

                {/* Forms Area */}
                <div className="relative z-10 min-h-[250px]">
                  <AnimatePresence mode="wait">
                    {activePaymentTab === 'card' && (
                      <motion.div 
                        key="card-form"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <label className={`text-[9px] font-black uppercase tracking-widest px-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Card Number</label>
                          <div className="relative">
                            <input 
                              type="text" 
                              placeholder="0000 0000 0000 0000" 
                              className={`w-full border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all font-mono tracking-widest ${
                                isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white placeholder:text-gray-800' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300'
                              }`}
                            />
                            <CardIcon size={18} className={`absolute right-5 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-700' : 'text-slate-300'}`} />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className={`text-[9px] font-black uppercase tracking-widest px-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Expiry</label>
                            <input 
                              type="text" 
                              placeholder="MM/YY" 
                              className={`w-full border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all font-mono ${
                                isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white placeholder:text-gray-800' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300'
                              }`}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className={`text-[9px] font-black uppercase tracking-widest px-1 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>CVC</label>
                            <input 
                              type="password" 
                              placeholder="***" 
                              className={`w-full border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-blue-500 transition-all font-mono ${
                                isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white placeholder:text-gray-800' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300'
                              }`}
                            />
                          </div>
                        </div>

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[22px] flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98] mt-6">
                          <LockKeyhole size={20} />
                          Securely Pay ${totalAmount.toFixed(2)}
                        </button>
                        
                        <div className="flex items-center justify-center gap-4 opacity-20 grayscale mt-6">
                           <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6" alt="Visa" />
                           <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6" alt="MasterCard" />
                        </div>
                      </motion.div>
                    )}

                    {activePaymentTab === 'upi' && (
                      <motion.div 
                        key="upi-form"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="py-12 text-center space-y-6"
                      >
                        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mx-auto text-blue-500">
                          <Smartphone size={32} />
                        </div>
                        <div className="space-y-2">
                          <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>UPI Payment</p>
                          <p className={`text-xs px-8 ${isDark ? 'text-gray-600' : 'text-slate-500'}`}>Complete the transaction via your favorite UPI app by entering your VPA or scanning the QR code.</p>
                        </div>
                        <button className={`w-full font-bold py-4 rounded-2xl border transition-all ${
                          isDark ? 'bg-[#1A212E] hover:bg-[#252D3D] text-white border-[#1E2530]' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
                        }`}>
                          Generate QR Code
                        </button>
                      </motion.div>
                    )}

                    {activePaymentTab === 'netbanking' && (
                      <motion.div 
                        key="bank-form"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="py-12 text-center space-y-6"
                      >
                        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mx-auto text-blue-500">
                          <Building2 size={32} />
                        </div>
                        <div className="space-y-2">
                          <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Net Banking</p>
                          <p className={`text-xs px-8 ${isDark ? 'text-gray-600' : 'text-slate-500'}`}>Securely redirecting to your bank's official portal for authorization.</p>
                        </div>
                        <select className={`w-full border rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-blue-500 appearance-none ${
                          isDark ? 'bg-[#0B0E14] border-[#1E2530] text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}>
                          <option>Select your bank</option>
                          <option>HDFC Bank</option>
                          <option>SBI</option>
                          <option>ICICI Bank</option>
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className={`h-16 border-t flex items-center justify-between px-10 flex-shrink-0 z-30 transition-colors ${isDark ? 'bg-[#0B0E14] border-[#1E2530]' : 'bg-white border-slate-100 shadow-sm'}`}>
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-blue-600/20 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Powered by MockMaster Pay</span>
        </div>
        <div className={`flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-gray-700' : 'text-slate-300'}`}>
          <button className="hover:text-blue-500 transition-colors">Privacy</button>
          <button className="hover:text-blue-500 transition-colors">Terms</button>
          <button className="hover:text-blue-500 transition-colors">Security</button>
        </div>
      </footer>
    </div>
  );
};

const CheckoutFeature: React.FC<{ text: string, theme?: 'light' | 'dark' }> = ({ text, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  return (
    <div className="flex items-center gap-4 group">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${isDark ? 'bg-blue-600/10 group-hover:bg-blue-600/20' : 'bg-blue-50 group-hover:bg-blue-100'}`}>
        <Check size={12} className="text-blue-500" />
      </div>
      <span className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-400 group-hover:text-gray-200' : 'text-slate-500 group-hover:text-slate-900'}`}>{text}</span>
    </div>
  );
};

const TrustIndicator: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-3 text-blue-500/60">
    <div className="w-9 h-9 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center shadow-sm">
      {icon}
    </div>
    <span className="text-[10px] font-black uppercase tracking-widest">{text}</span>
  </div>
);

const PricingItem: React.FC<{ label: string; value: string; isPositive?: boolean, theme?: 'light' | 'dark' }> = ({ label, value, isPositive, theme = 'dark' }) => (
  <div className="flex items-center justify-between text-sm">
    <span className={`font-medium ${theme === 'dark' ? 'text-gray-600' : 'text-slate-400'}`}>{label}</span>
    <span className={`font-bold ${isPositive ? 'text-green-500' : theme === 'dark' ? 'text-gray-300' : 'text-slate-700'}`}>{value}</span>
  </div>
);

const CheckoutTab: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative ${
      active ? 'text-blue-500' : 'text-gray-600 hover:text-gray-400'
    }`}
  >
    {label}
    {active && (
      <motion.div 
        layoutId="checkoutTabUnderline"
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" 
      />
    )}
  </button>
);

export default CheckoutPage;
