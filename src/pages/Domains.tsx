import React, { useState } from 'react';
import { Search, Plus, Globe, ShieldCheck, ChevronRight, Filter, MoreVertical, Database, RefreshCcw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DomainCard = ({ domain, date, trust, icon: Icon, onDelete }: { domain: string, date: string, trust: string, icon: any, onDelete: () => void }) => (
  <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{domain}</p>
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">Added {date} • {trust}</p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded">Verified</span>
      <button 
        onClick={onDelete}
        className="p-2 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
        title="Remove domain"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  </div>
);

export default function Domains() {
  const [domains, setDomains] = useState([
    { id: 1, domain: "google.com", date: "Oct 12, 2023", trust: "System", icon: Globe },
    { id: 2, domain: "stripe.com", date: "Nov 04, 2023", trust: "Verified", icon: ShieldCheck },
    { id: 3, domain: "github.com", date: "Nov 04, 2023", trust: "Verified", icon: Database },
    { id: 4, domain: "app.intercom.io", date: "Jan 20, 2024", trust: "Custom", icon: RefreshCcw },
    { id: 5, domain: "internal.legacy-archive.org", date: "Jan 20, 2024", trust: "Legacy", icon: Database }
  ]);

  const [filterQuery, setFilterQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDomain, setNewDomain] = useState('');

  const filteredDomains = domains.filter(d => d.domain.toLowerCase().includes(filterQuery.toLowerCase()));

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim()) return;

    const newEntry = {
      id: Date.now(),
      domain: newDomain.trim().toLowerCase(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      trust: 'Custom',
      icon: Globe
    };

    setDomains([newEntry, ...domains]);
    setNewDomain('');
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    setDomains(domains.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Active Allowlist</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">{domains.length}</p>
            <div className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded font-bold text-[10px] uppercase tracking-tight">+1 this week</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Last Sync</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900">Just now</p>
        </div>
        <div className="bg-white border border-slate-200 p-4 sm:p-5 rounded-xl shadow-sm flex flex-col justify-center sm:col-span-2 lg:col-span-1">
           <button 
             onClick={() => setIsModalOpen(true)}
             className="bg-blue-600 text-white w-full py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-blue-100"
           >
             <Plus className="w-4 h-4" /> Add New Domain
           </button>
        </div>
      </div>

      {/* Registry Card */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[400px]">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-tight w-full sm:w-auto text-center sm:text-left">Trusted Domain Registry</h3>
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              type="text" 
              placeholder="Filter domains..." 
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs outline-none focus:bg-white focus:border-blue-200 transition-all w-full sm:w-48"
            />
          </div>
        </div>
        <div className="p-2 sm:p-4 space-y-1">
          {filteredDomains.map(d => (
             <DomainCard 
               key={d.id} 
               domain={d.domain} 
               date={d.date} 
               trust={d.trust} 
               icon={d.icon} 
               onDelete={() => handleDelete(d.id)}
             />
          ))}
          {filteredDomains.length === 0 && (
             <div className="p-8 text-center text-sm text-slate-500 italic">
               No domains found matching "{filterQuery}"
             </div>
          )}
        </div>
      </section>

      {/* Add Domain Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                   <Globe className="w-5 h-5 text-blue-500" />
                   Add Trusted Domain
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleAddDomain} className="p-6 space-y-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Domain Name</label>
                    <input 
                      type="text"
                      autoFocus
                      required
                      placeholder="e.g. example.com"
                      value={newDomain}
                      onChange={(e) => setNewDomain(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                 </div>
                 <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 leading-relaxed font-medium">
                       Adding a domain here will automatically bypass future security scans. Only add domains you explicitly trust.
                    </p>
                 </div>
                 <div className="pt-2 flex justify-end gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={!newDomain.trim()}
                      className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      Save Domain
                    </button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
