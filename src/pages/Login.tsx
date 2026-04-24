import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Chrome, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { user, signInWithGoogle, signInWithEmail, loading } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const handleGoogleLogin = async () => {
    try {
      setIsSubmitting(true);
      setError('');
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Google Login failed", err);
      if (err.code === 'auth/popup-closed-by-user') {
         setError('Google login cancelled.');
      } else {
         setError('Google login failed. Please try again or use email.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setError('');
      await signInWithEmail(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Email login failed", err);
      setError('Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-4 sm:p-6 text-slate-900 border-slate-200 shadow-sm rounded-xl">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-10"
      >
        <div className="flex flex-col items-center mb-6 sm:mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 sm:mb-6 text-slate-400 hover:text-slate-600 transition-colors text-[10px] font-bold uppercase tracking-widest group">
            <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="Logo" className="w-4 h-4 object-contain group-hover:scale-110 transition-transform" />
            Back to Home
          </Link>
          <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="SecureURL Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain mb-4" />
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">SecureURL Login</h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">Precision digital guardianship</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleManualLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-lg py-3 px-4 text-sm font-medium outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
             <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
                <button type="button" className="text-[10px] font-bold text-blue-600 uppercase tracking-wider hover:underline">Forgot?</button>
             </div>
            <input 
              type="password" 
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-lg py-3 px-4 text-sm font-medium outline-none transition-all"
            />
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white font-bold py-3.5 sm:py-4 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-sm sm:text-base"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>

        <div className="relative my-8 text-center">
           <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
           <span className="relative bg-white px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest">Or</span>
        </div>

        <div>
           <button 
             type="button"
             onClick={handleGoogleLogin}
             disabled={isSubmitting}
             className="w-full flex items-center justify-center gap-2 py-3 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors font-semibold text-xs text-slate-600 cursor-pointer disabled:opacity-70"
           >
              <Chrome className="w-4 h-4" /> Continue with Google
           </button>
        </div>

        <p className="mt-10 text-center text-xs font-semibold text-slate-400">
          New here? <Link to="/signup" className="text-blue-600 hover:underline">Create an account</Link>
        </p>
      </motion.div>

      <footer className="mt-12 flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
         <Link to="#" className="hover:text-blue-600 transition-colors">Privacy</Link>
         <Link to="#" className="hover:text-blue-600 transition-colors">Safety</Link>
         <Link to="#" className="hover:text-blue-600 transition-colors">Terms</Link>
      </footer>
    </div>
  );
}
