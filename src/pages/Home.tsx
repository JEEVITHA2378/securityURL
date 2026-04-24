import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Zap, Globe, Search, Database, Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50 flex items-center justify-between px-6 sm:px-12 text-slate-900">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
           <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="SecureURL Logo" className="w-8 h-8 object-contain" />
           <span>SecureURL</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
           <Link to="#" className="hover:text-slate-900 transition-colors">Platform</Link>
           <Link to="#" className="hover:text-slate-900 transition-colors">Resources</Link>
           <Link to="#" className="hover:text-slate-900 transition-colors">Pricing</Link>
           <Link to="#" className="hover:text-slate-900 transition-colors">Security</Link>
        </div>
        <div className="flex items-center gap-4">
           <div className="hidden sm:flex items-center gap-4">
             <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">Sign In</Link>
             <Link to="/signup" className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all">Get Started</Link>
           </div>
           <button 
             className="md:hidden p-2 text-slate-600"
             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
           >
             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
           </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 bg-white border-b border-slate-100 z-40 md:hidden p-6 space-y-4 shadow-xl"
          >
            <div className="flex flex-col gap-4 text-sm font-medium text-slate-500">
               <Link to="#" className="hover:text-slate-900 py-2 border-b border-slate-50">Platform</Link>
               <Link to="#" className="hover:text-slate-900 py-2 border-b border-slate-50">Resources</Link>
               <Link to="#" className="hover:text-slate-900 py-2 border-b border-slate-50">Pricing</Link>
               <Link to="#" className="hover:text-slate-900 py-2 border-b border-slate-50">Security</Link>
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <Link to="/login" className="w-full text-center py-3 text-sm font-semibold text-slate-600 border border-slate-200 rounded-lg">Sign In</Link>
              <Link to="/signup" className="w-full text-center py-3 bg-slate-900 text-white rounded-lg text-sm font-semibold">Get Started</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 sm:px-12 text-center max-w-5xl mx-auto">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-8"
         >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-100">
               <Zap className="w-3 h-3" /> Real-time Threat Intelligence
            </div>
            <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
               Detect and Block <br className="hidden sm:block" />
               <span className="text-blue-600">Malicious Endpoints</span>
            </h1>
            <p className="text-base sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
               SecureURL provides sub-second analysis for modern security teams. Protect your perimeter from phishing, malware, and credential harvest campaigns.
            </p>
            
            <div className="max-w-2xl mx-auto p-1.5 sm:p-2 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100 flex flex-col sm:flex-row gap-2 mt-12 overflow-hidden">
               <div className="flex-1 flex items-center bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 sm:py-0">
                  <Globe className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                  <input 
                    type="text" 
                    placeholder="https://verify.suspicious-link.net"
                    className="bg-transparent border-none outline-none text-slate-700 font-medium w-full text-sm sm:text-base"
                  />
               </div>
               <Link to="/scan" className="bg-blue-600 text-white px-8 py-3.5 sm:py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 text-sm sm:text-base">
                  Analyze Now <ArrowRight className="w-4 h-4" />
               </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mt-12 opacity-50">
               <div className="flex items-center gap-2 grayscale"><Activity className="w-5 h-5" /> <span className="font-bold text-sm text-slate-900">SecurityVanguard</span></div>
               <div className="flex items-center gap-2 grayscale"><ShieldCheck className="w-5 h-5" /> <span className="font-bold text-sm text-slate-900">TrustBlock</span></div>
               <div className="flex items-center gap-2 grayscale"><Database className="w-5 h-5" /> <span className="font-bold text-sm text-slate-900">DataGuard</span></div>
            </div>
         </motion.div>
      </section>

      {/* Stats / Proof */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 px-6 sm:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
         <div className="text-center group">
            <h3 className="text-4xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">1.2B+</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">Scans Performed</p>
         </div>
         <div className="text-center group">
            <h3 className="text-4xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">42k</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">Daily Threats Blocked</p>
         </div>
         <div className="text-center group">
            <h3 className="text-4xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">99.9%</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">Precision Accuracy</p>
         </div>
         <div className="text-center group">
            <h3 className="text-4xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">&lt;50ms</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">Analysis Latency</p>
         </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 sm:px-12 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-slate-900">
            {[
              { icon: Zap, title: "Sub-second Analysis", desc: "Our global edge network processes heuristics and reputation data in under 50ms." },
              { icon: ShieldCheck, title: "Phishing Detection", desc: "Identify visual clones and malicious redirect chains using advanced ML models." },
              { icon: Search, title: "Deep Intelligence", desc: "Extract SSL data, domain age, host reputation, and network history for every URL." }
            ].map((f, i) => (
              <div key={i} className="space-y-4 p-8 bg-white border border-slate-100 rounded-2xl hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50/50 transition-all group">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                   <f.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold">{f.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-16 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
         <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-slate-900">
            <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="SecureURL Logo" className="w-6 h-6 object-contain" />
            <span>SecureURL</span>
         </div>
         <div className="flex gap-10 text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">
            <Link to="#" className="hover:text-blue-600 transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">Terms</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">Compliance</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">Status</Link>
         </div>
         <p className="text-[10px] text-slate-300 font-medium uppercase tracking-widest">© 2024 SecureURL. All rights reserved.</p>
      </footer>
    </div>
  );
}
