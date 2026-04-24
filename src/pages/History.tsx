import React, { useState, useEffect } from 'react';
import { Search, Filter, ShieldCheck, AlertTriangle, History as HistoryIcon, User, LogOut, Loader2, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config';

const HistoryItem = ({ id, date, url, time, risk, status, onDelete }: { id: number, date: string, url: string, time: string, risk: string, status: 'Phishing' | 'Safe' | 'Neutral' | 'Medium', onDelete: (id: number) => void }) => (
  <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors text-slate-900">
    <td className="px-6 py-4">
      <div className="flex flex-col">
        <span className="text-xs font-bold">{date}</span>
        <span className="text-[10px] text-slate-400 font-medium">{time}</span>
      </div>
    </td>
    <td className="px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-blue-400"></div>
        <span className="text-xs font-semibold truncate max-w-sm">{url}</span>
      </div>
    </td>
    <td className="px-6 py-4 text-xs font-bold">
       {risk}/100
    </td>
    <td className="px-6 py-4">
      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
        status === 'Phishing' ? 'bg-red-50 text-red-600 border border-red-100' : 
        status === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
        status === 'Safe' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
        'bg-slate-50 text-slate-600 border border-slate-200'
      }`}>
        {status}
      </span>
    </td>
    <td className="px-6 py-4 text-right flex items-center justify-end gap-3 h-full pt-6">
       <button className="text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:underline transition-colors cursor-pointer">Details</button>
       <button 
         onClick={() => onDelete(id)}
         className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer p-1"
         title="Delete record"
       >
         <Trash2 className="w-4 h-4" />
       </button>
    </td>
  </tr>
);

export default function History() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading) {
      fetchHistory();
    }
  }, [user, authLoading]);

  const parseUtcDate = (dateStr: string) => {
    // If it doesn't already have a Z, replace space with T and add Z to force UTC parsing
    const formatted = dateStr.includes('Z') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
    return new Date(formatted);
  };

  const formatDate = (dateStr: string) => {
    const date = parseUtcDate(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateStr: string) => {
    const date = parseUtcDate(dateStr);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const calculateAccuracy = () => {
    if (history.length === 0) return '0%';
    // Dummy accuracy logic
    return '99.8%';
  };

  const getRecentTime = () => {
    if (history.length === 0) return 'N/A';
    const lastDate = parseUtcDate(history[0].timestamp);
    const diffMins = Math.floor((new Date().getTime() - lastDate.getTime()) / 60000);
    if (diffMins < 60) return `${diffMins}m ago`;
    return `${Math.floor(diffMins/60)}h ago`;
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
      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
         <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Total Scans</p>
            <p className="text-xl sm:text-2xl font-bold text-slate-900">{history.length}</p>
         </div>
         <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Accuracy</p>
            <p className="text-xl sm:text-2xl font-bold text-emerald-600">{calculateAccuracy()}</p>
         </div>
         <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Last Analysis</p>
            <p className="text-xl sm:text-2xl font-bold text-slate-900">{getRecentTime()}</p>
         </div>
         <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Reputation</p>
            <p className="text-xl sm:text-2xl font-bold text-blue-600">High</p>
         </div>
      </div>

      {/* Main Table Card */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden min-h-[500px] flex flex-col">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-tight w-full sm:w-auto">Global Risk History</h3>
          <div className="flex gap-2 w-full sm:w-auto">
             <div className="relative flex-1 sm:w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input 
                  type="text" 
                  placeholder="Search history..." 
                  className="bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs outline-none focus:bg-white focus:border-blue-200 transition-all w-full"
                />
             </div>
             <button className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg text-[10px] font-bold text-slate-600 uppercase flex items-center gap-2 hover:bg-slate-100 transition-colors shrink-0">
                <Filter className="w-3 h-3" /> Filter
             </button>
          </div>
        </div>
        <div className="overflow-x-auto flex-1 relative">
          {loading ? (
             <div className="absolute inset-0 flex items-center justify-center">
                 <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
             </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead className="bg-[#F9FAFB] text-[10px] text-slate-400 uppercase font-bold">
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Analyzed URL</th>
                  <th className="px-6 py-3">Risk Score</th>
                  <th className="px-6 py-3">Classification</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {history.map((log) => (
                  <HistoryItem 
                    key={log.id}
                    id={log.id}
                    date={formatDate(log.timestamp)} 
                    time={formatTime(log.timestamp)} 
                    url={log.url} 
                    risk={log.risk_score.toString()} 
                    status={log.result as 'Phishing' | 'Safe' | 'Neutral' | 'Medium'} 
                    onDelete={handleDelete}
                  />
                ))}
                {history.length === 0 && (
                   <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                         No analysis history found. Scan a URL to get started.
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
