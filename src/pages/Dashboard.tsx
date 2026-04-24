import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, ShieldCheck, AlertTriangle, Link as LinkIcon, ChevronRight, Loader2, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config';

export default function Dashboard() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanUrl, setScanUrl] = useState('');
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const response = await fetch(`${API_BASE_URL}/history?user_id=${user.uid}`);
        if (response.ok) {
          const data = await response.json();
          setHistory(data);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard history:', error);
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading) {
      fetchHistory();
    }
  }, [user, authLoading]);

  const parseUtcDate = (dateStr: string) => {
    const formatted = dateStr.includes('Z') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
    return new Date(formatted);
  };

  const formatDate = (dateStr: string) => {
    const date = parseUtcDate(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const getRisksBlocked = () => {
    return history.filter(item => item.result === 'Phishing').length;
  };

  const handleScanClick = () => {
    navigate('/scan');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this log?")) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/history/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setHistory(history.filter(item => item.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete log:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Agent'}
        </h2>
        <p className="text-sm text-slate-500 mt-1">Your security perimeter is active and monitoring.</p>
      </div>

      {/* Quick Scan Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
        <div className="w-full flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
          <span className="text-slate-400 mr-2 text-sm font-medium shrink-0">https://</span>
          <input 
            type="text" 
            placeholder="Analyze a new URL..." 
            className="bg-transparent border-none outline-none text-sm w-full font-medium text-slate-700" 
            value={scanUrl}
            onChange={(e) => setScanUrl(e.target.value)}
          />
        </div>
        <button 
          onClick={handleScanClick}
          className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer shadow-sm shadow-blue-100"
        >
          Run Deep Scan
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Total Scans</p>
          <p className="text-xl sm:text-2xl font-bold text-slate-900">{loading ? '...' : history.length}</p>
        </div>
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Risks Blocked</p>
          <p className="text-xl sm:text-2xl font-bold text-red-600">{loading ? '...' : getRisksBlocked()}</p>
        </div>
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Trusted Domains</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-600">89</p>
        </div>
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Global Rating</p>
          <p className="text-xl sm:text-2xl font-bold text-blue-600">A+</p>
        </div>
      </div>

      {/* Recent History Table Alternative */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900">Recent Risk History</h3>
          <button onClick={() => navigate('/history')} className="text-[11px] sm:text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">View All</button>
        </div>
        <div className="overflow-x-auto relative min-h-[200px]">
          {loading ? (
             <div className="absolute inset-0 flex items-center justify-center">
                 <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
             </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="bg-[#F9FAFB] text-[10px] text-slate-400 uppercase font-bold">
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">URL</th>
                  <th className="px-6 py-3 text-center">Risk Score</th>
                  <th className="px-6 py-3 text-center">Status</th>
                  <th className="px-6 py-3 w-16"></th>
                </tr>
              </thead>
              <tbody className="text-xs">
                {history.slice(0, 5).map((item) => (
                  <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-slate-500 font-medium whitespace-nowrap">{formatDate(item.timestamp)}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      <div className="max-w-[200px] sm:max-w-[300px] truncate">{item.url}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600 text-center">{item.risk_score}/100</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block px-2 py-1 rounded-full font-bold uppercase tracking-tight text-[9px] sm:text-[10px] ${
                        item.result === 'Phishing' ? 'bg-red-50 text-red-600 border border-red-100' : 
                        item.result === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                        'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        {item.result === 'Phishing' ? 'CRITICAL' : item.result === 'Medium' ? 'MEDIUM RISK' : 'SAFE'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button 
                         onClick={() => handleDelete(item.id)}
                         className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer p-1.5"
                         title="Delete record"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </td>
                  </tr>
                ))}
                {history.length === 0 && (
                   <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                         No recent scans.
                      </td>
                   </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
