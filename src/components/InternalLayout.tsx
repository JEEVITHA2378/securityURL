import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Search, 
  History, 
  Globe, 
  Bell, 
  Settings, 
  User, 
  LogOut,
  ChevronRight,
  TrendingUp,
  LifeBuoy,
  Activity,
  AlertTriangle,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

const SidebarLink = ({ to, icon: Icon, label, active, onClick }: { to: string, icon: any, label: string, active: boolean, onClick?: () => void }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
      active 
        ? 'bg-blue-50 text-blue-700' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span>{label}</span>
  </Link>
);

export default function InternalLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut, loading } = useAuth();
  const currentPath = location.pathname;
  
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [loading, user, navigate]);

  const confirmLogout = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error("Sign out failed", error);
    }
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  if (loading || !user) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const sidebarContent = (
    <>
      <div>
        <div className="flex items-center gap-2 mb-10 px-2 font-bold text-xl tracking-tight">
          <Link to="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
            <img src="https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png" alt="SecureURL Logo" className="w-8 h-8 object-contain" />
            <span>SecureURL</span>
          </Link>
        </div>

        <nav className="space-y-1">
          <SidebarLink 
            to="/dashboard" 
            icon={Activity} 
            label="Dashboard" 
            active={currentPath === '/dashboard'} 
            onClick={closeMobileMenu}
          />
          <SidebarLink 
            to="/scan" 
            icon={Search} 
            label="URL Scanner" 
            active={currentPath === '/scan'} 
            onClick={closeMobileMenu}
          />
          <SidebarLink 
            to="/history" 
            icon={History} 
            label="Risk History" 
            active={currentPath === '/history'} 
            onClick={closeMobileMenu}
          />
          <SidebarLink 
            to="/domains" 
            icon={ShieldCheck} 
            label="Trusted Domains" 
            active={currentPath === '/domains'} 
            onClick={closeMobileMenu}
          />
        </nav>
      </div>

      <div className="px-2 space-y-4">
        <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 border border-slate-100">
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white text-xs font-bold uppercase">
                {user?.displayName ? user.displayName.charAt(0) : (user?.email ? user.email.charAt(0) : 'U')}
              </div>
            )}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate text-slate-900">{user?.displayName || 'User Profile'}</p>
            <p className="text-[10px] text-blue-600 font-bold truncate tracking-tight">{user?.email || 'Security Intelligence'}</p>
          </div>
        </div>
        <button 
          onClick={handleLogoutClick}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-500 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-slate-900 relative">
      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setShowLogoutConfirm(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative bg-white rounded-2xl shadow-xl border border-slate-200 p-6 w-full max-w-sm mx-4 overflow-hidden"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4 text-red-500">
                  <LogOut className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Are you sure you want to logout?</h3>
                <p className="text-sm text-slate-500 mb-6">You will need to sign in again to access the SecureURL dashboard.</p>
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => setShowLogoutConfirm(false)}
                    className="flex-1 py-2.5 px-4 rounded-lg font-semibold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmLogout}
                    className="flex-1 py-2.5 px-4 rounded-lg font-semibold text-sm bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
                  >
                    Yes, Logout
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={closeMobileMenu}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute inset-y-0 left-0 w-[280px] bg-white border-r border-slate-200 flex flex-col justify-between py-6 px-4 shadow-2xl"
            >
              {/* Close button */}
              <button 
                onClick={closeMobileMenu}
                className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar — hidden on mobile */}
      <aside className="hidden lg:flex w-64 border-r border-slate-200 bg-white flex-col justify-between py-6 px-4 shrink-0 fixed inset-y-0 left-0 z-50">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer -ml-2"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-semibold truncate">
              {currentPath === '/dashboard' ? 'Security Dashboard' : 
               currentPath === '/scan' ? 'URL Scanner' : 
               currentPath === '/history' ? 'Risk History' : 
               currentPath === '/domains' ? 'Trusted Domain Registry' : 'Overview'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLogoutClick}
              className="bg-slate-900 text-white px-3 sm:px-4 py-1.5 rounded text-xs font-medium hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto h-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}

