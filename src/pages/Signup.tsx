import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Chrome, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const navigate = useNavigate();
  const { user, signInWithGoogle, signUpWithEmail, loading } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const handleGoogleSignup = async () => {
    try {
      setIsSubmitting(true);
      setError('');
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Signup failed", err);
      if (err.code === 'auth/popup-closed-by-user') {
         setError('Google login cancelled.');
      } else {
         setError('Google signup failed. Please try again or use email.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManualSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setError('');
      await signUpWithEmail(email, password, name);
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Email signup failed", err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Email is already in use.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.');
      } else {
        setError('Failed to create account.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-4 sm:p-6 text-slate-900">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-10"
      >
        <div className="flex flex-col items-center mb-6 sm:mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 sm:mb-6 text-slate-400 hover:text-slate-600 transition-colors text-[10px] font-bold uppercase tracking-widest group">
            <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="Logo" className="w-4 h-4 object-contain group-hover:scale-110 transition-transform" />
            Back to Home
          </Link>
          <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="SecureURL Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain mb-4" />
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-center">Establish Perimeter</h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">Join the SecureURL safety network</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleManualSignup} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-lg py-3 px-4 text-sm font-medium outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Work Email</label>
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
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Choose Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 rounded-lg py-3 px-4 text-sm font-medium outline-none transition-all"
            />
          </div>

          <div className="flex items-start gap-3 py-2">
             <input type="checkbox" id="terms" className="mt-1" required />
             <label htmlFor="terms" className="text-xs text-slate-500 leading-tight">
               I agree to the <Link to="#" className="text-blue-600 hover:underline">Security Protocols</Link> and data processing terms.
             </label>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white font-bold py-3.5 sm:py-4 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70 text-sm sm:text-base"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Create Security Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
          </button>
        </form>

        <div className="relative my-8 text-center">
           <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
           <span className="relative bg-white px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest">Or</span>
        </div>

        <div>
           <button 
             type="button"
             onClick={handleGoogleSignup}
             disabled={isSubmitting || loading}
             className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all font-bold text-sm text-slate-700 cursor-pointer disabled:opacity-50"
           >
              <Chrome className="w-5 h-5" /> {isSubmitting ? 'Initializing...' : 'Continue with Google'}
           </button>
        </div>

        <p className="mt-8 text-center text-xs font-semibold text-slate-400">
          Already verified? <Link to="/login" className="text-blue-600 hover:underline">Sign In</Link>
        </p>
      </motion.div>

      <p className="mt-12 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
        © 2024 SecureURL Protection
      </p>
    </div>
  );
}
