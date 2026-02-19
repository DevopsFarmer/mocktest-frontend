
import React, { useState } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { Rocket, Mail, Lock, User, ArrowRight, Chrome, X, CheckCircle2, Eye, EyeOff, AlertCircle } from 'lucide-react';

// Fix framer-motion type errors in some environments
const motion = motionBase as any;

interface AuthPageProps {
  onLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  
  // Form states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  // Visibility states for passwords
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation for Signup
    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate recovery email send
    setTimeout(() => {
      setIsLoading(false);
      setRecoverySent(true);
    }, 1200);
  };

  const closeForgotModal = () => {
    setIsForgotModalOpen(false);
    setRecoverySent(false);
    setRecoveryEmail('');
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setError(null);
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0E14] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[120px]"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[480px] bg-[#12161E] border border-[#1E2530] rounded-[40px] p-10 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-600/20">
            <Rocket size={32} fill="white" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight">
            {isLogin ? 'Welcome Back' : 'Join ExamMaster'}
          </h1>
          <p className="text-gray-500 text-sm font-medium px-4">
            {isLogin 
              ? 'Enter your credentials to access your student dashboard.' 
              : 'Create an account to start your journey towards academic excellence.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden"
              >
                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest px-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input 
                    type="text" 
                    placeholder="Alex Thompson"
                    required={!isLogin}
                    className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-3.5 pl-12 pr-4 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest px-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
              <input 
                type="email" 
                placeholder="alex@example.com"
                required
                className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-3.5 pl-12 pr-4 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Password</label>
              {isLogin && (
                <button 
                  type="button" 
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-blue-500 text-[10px] font-bold uppercase tracking-widest hover:text-blue-400 active:scale-95 transition-all outline-none"
                >
                  Forgot?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-[#0B0E14] border rounded-2xl py-3.5 pl-12 pr-12 text-sm text-gray-200 focus:outline-none transition-all ${error && !isLogin ? 'border-red-500/50' : 'border-[#1E2530] focus:border-blue-500'}`}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden"
              >
                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest px-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    required={!isLogin}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full bg-[#0B0E14] border rounded-2xl py-3.5 pl-12 pr-12 text-sm text-gray-200 focus:outline-none transition-all ${error ? 'border-red-500/50' : 'border-[#1E2530] focus:border-blue-500'}`}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-3 text-red-500 text-xs font-bold"
            >
              <AlertCircle size={16} />
              {error}
            </motion.div>
          )}

          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3 relative overflow-hidden"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </form>

        <div className="mt-8 flex flex-col items-center">
          <div className="flex items-center gap-4 w-full mb-8">
            <div className="h-[1px] flex-1 bg-[#1E2530]"></div>
            <span className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">Or continue with</span>
            <div className="h-[1px] flex-1 bg-[#1E2530]"></div>
          </div>

          <div className="w-full">
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl bg-[#1A212E] border border-[#1E2530] text-gray-300 hover:text-white hover:bg-[#252D3D] transition-all text-xs font-bold active:scale-95">
              <Chrome size={16} />
              Continue with Google
            </button>
          </div>

          <p className="mt-10 text-gray-500 text-sm font-medium">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={toggleAuthMode}
              className="text-blue-500 font-bold hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </motion.div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {isForgotModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeForgotModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden p-10"
            >
              <button 
                onClick={closeForgotModal}
                className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <AnimatePresence mode="wait">
                {recoverySent ? (
                  <motion.div 
                    key="sent"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center justify-center text-green-500 mx-auto mb-6">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2">Check Your Inbox</h3>
                    <p className="text-gray-500 text-sm mb-8">
                      We've sent recovery instructions to your email address.
                    </p>
                    <button 
                      onClick={closeForgotModal}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all"
                    >
                      Back to Login
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                      <Mail size={32} />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2">Recover Password</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                      Enter your email below and we'll send you a link to reset your account password securely.
                    </p>
                    
                    <form onSubmit={handleRecoverySubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest px-1">Registered Email</label>
                        <input 
                          type="email" 
                          required
                          value={recoveryEmail}
                          onChange={(e) => setRecoveryEmail(e.target.value)}
                          placeholder="yourname@domain.com"
                          className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-all"
                        />
                      </div>
                      <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <span>Send Reset Link</span>
                            <ArrowRight size={18} />
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuthPage;
