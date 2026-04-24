import React, { useState, useRef, useEffect } from 'react';
import { Search, Zap, AlertTriangle, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { API_BASE_URL } from '../config';

export default function Scanner() {
  const { user } = useAuth();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [logs, setLogs] = useState<{ time: string, text: string }[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const parseUtcDate = (dateStr: string) => {
    const formatted = dateStr.includes('Z') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
    return new Date(formatted);
  };

  const addLog = (text: string) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [...prev, { time, text }]);
  };

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    setError('');
    setResult(null);
    setLogs([]);

    try {
      addLog(`Initializing analysis for: ${url}`);
      addLog("Extracting lexical features...");
      
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          url, 
          user_id: user?.uid,
          user_email: user?.email 
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();
      
      addLog("Lexical features extracted successfully.");
      addLog("Running scikit-learn classification model...");
      
      setTimeout(() => {
        addLog(`Analysis complete. Result: ${data.result.toUpperCase()}`);
        setResult(data);
        setLoading(false);
      }, 800);
      
    } catch (err: any) {
      addLog(`Error: ${err.message}`);
      setError(err.message || 'An error occurred during analysis');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Scanner Input Header */}
      <div className="bg-white border border-slate-200 p-4 sm:p-6 rounded-xl shadow-sm space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Deep Threat Analysis</h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
             <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
             <input 
               type="text" 
               placeholder="Enter full URL for surgical analysis..."
               className="bg-transparent border-none outline-none text-sm w-full font-medium text-slate-700"
               value={url}
               onChange={(e) => setUrl(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
             />
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={loading || !url}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze'}
          </button>
        </div>
        {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Console */}
        <div className="lg:col-span-2 bg-[#1e293b] rounded-xl p-4 sm:p-6 shadow-sm overflow-hidden flex flex-col h-[350px] sm:h-[400px]">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-3 h-3 text-emerald-400" /> Live System Output
            </h3>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-400/50" />
              <div className="w-2 h-2 rounded-full bg-amber-400/50" />
              <div className="w-2 h-2 rounded-full bg-emerald-400/50" />
            </div>
          </div>
          <div className="flex-1 font-mono text-[11px] sm:text-xs overflow-y-auto space-y-1.5 custom-scrollbar pr-2">
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-white/10 italic">
                Awaiting input stream...
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                  <span className="text-white/30 shrink-0 select-none">[{log.time}]</span>
                  <span className={
                    log.text.includes('PHISHING') || log.text.includes('Error') ? 'text-red-400 font-bold' :
                    log.text.includes('SAFE') ? 'text-emerald-400 font-bold' :
                    log.text.includes('EXTRACTED') ? 'text-blue-400 font-bold' :
                    'text-blue-200/80'
                  }>
                    {log.text}
                  </span>
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Domain Context */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Domain Context</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-medium">Risk Level</span>
                <span className={`text-xs font-bold ${
                  result?.risk_level === 'High' ? 'text-red-600' : 
                  result?.risk_level === 'Medium' ? 'text-amber-600' : 
                  result?.risk_level === 'Low' ? 'text-emerald-600' : 'text-slate-400'
                }`}>
                  {result?.risk_level || '---'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-medium">Score</span>
                <span className="text-xs font-bold text-slate-900">{result ? `${result.risk_score}/100` : '---'}</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500 font-medium">Analyzed At</span>
                <span className="text-[10px] font-bold text-slate-900">{result?.timestamp?.split(' ')[1] || '---'}</span>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-5 rounded-xl border flex gap-4 ${
                  result.result === 'Phishing' 
                    ? 'bg-red-50 border-red-100 text-red-900' 
                    : result.result === 'Medium'
                      ? 'bg-amber-50 border-amber-100 text-amber-900'
                      : 'bg-emerald-50 border-emerald-100 text-emerald-900'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {result.result === 'Phishing' ? (
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-tight mb-1">
                    {result.result === 'Phishing' ? 'High Risk Threat' : 
                     result.result === 'Medium' ? 'Suspicious Activity' : 'Domain Verified Safe'}
                  </h4>
                  <p className="text-[11px] leading-relaxed opacity-80">
                    {result.result === 'Phishing' 
                      ? 'This URL has been flagged as a phishing threat. Accessing it may compromise your credentials or data.'
                      : result.result === 'Medium'
                        ? 'Potential risk factors detected. Proceed with extreme caution and verify the source.'
                        : 'No malicious patterns were detected. The domain appears to be safe and secure to visit.'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
