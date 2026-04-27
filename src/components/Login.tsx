import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogIn, 
  School, 
  ShieldCheck, 
  User, 
  Lock, 
  ArrowRight, 
  Fingerprint,
  Sparkles,
  Quote
} from 'lucide-react';

interface LoginProps {
  onLogin: (user: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showBiometric, setShowBiometric] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(email.split('@')[0] || 'Teacher');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-[#1E1B4B] transform skew-x-12 translate-x-32 hidden lg:block" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 relative z-10 items-center">
        
        {/* Left Side: Branding & Insights */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <School size={28} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">
              Arviona<span className="text-indigo-600">Labs</span>
            </h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-slate-900 leading-tight">
              Empowering the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Next Generation
              </span>
            </h2>
            <p className="text-slate-500 text-lg max-w-md">
              A unified workspace for educators to inspire, track, and manage student success with clarity.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 max-w-sm relative group overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform">
               <Quote size={48} />
             </div>
             <p className="text-slate-600 italic mb-4 relative z-10">
               "Education is not the filling of a pail, but the lighting of a fire."
             </p>
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-slate-100" />
               <div>
                  <p className="text-sm font-bold text-slate-900">William Butler Yeats</p>
                  <p className="text-xs text-slate-400">Daily Inspiration</p>
               </div>
             </div>
          </div>
        </motion.div>

        {/* Right Side: Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:pl-12"
        >
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-200/50 border border-indigo-50 relative overflow-hidden">
            {/* Unique Design Element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full -mr-16 -mt-16" />
            
            <div className="mb-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Educator Entrance</h3>
              <p className="text-slate-400">Secure access to your classroom insights</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Work Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    <User size={20} />
                  </div>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@school.edu"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-2 text-slate-700">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold">Password</label>
                  <button type="button" className="text-xs text-indigo-600 hover:underline font-medium">Forgot?</button>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-900"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 group transition-all"
              >
                {isLoading ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    Enter Workspace
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Quick Access Options</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowBiometric(!showBiometric)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-all text-sm font-medium border border-transparent hover:border-indigo-100"
                >
                  <Fingerprint size={18} />
                  Biometric
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-all text-sm font-medium border border-transparent hover:border-indigo-100">
                  <Sparkles size={18} />
                  School SSO
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showBiometric && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-white flex flex-col items-center justify-center p-10 text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-indigo-50 flex items-center justify-center mb-6 relative">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-0 bg-indigo-500/20 rounded-full" 
                    />
                    <Fingerprint size={48} className="text-indigo-600 relative z-10" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Scan Biometric</h4>
                  <p className="text-slate-500 mb-8 max-w-[200px]">Place your finger on the reader to continue</p>
                  <button 
                     onClick={() => {
                        setIsLoading(true);
                        setTimeout(() => onLogin('Teacher'), 1000);
                     }}
                     className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg"
                  >
                    Simulate Success
                  </button>
                  <button 
                    onClick={() => setShowBiometric(false)}
                    className="mt-4 text-xs text-slate-400 hover:text-indigo-600 uppercase tracking-widest font-bold"
                  >
                    Cancel
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-center mt-8 text-slate-400 text-sm">
            Need enrollment assistance? <a href="#" className="text-indigo-600 font-bold hover:underline">Contact IT Support</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
