import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code2, BrainCircuit, LineChart, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'motion/react';

export default function Layout() {
  const { signOut, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  const navItems = [
    { to: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { to: '/dsa', label: 'DSA Practice', icon: <Code2 size={20} /> },
    { to: '/aptitude', label: 'Aptitude Prep', icon: <BrainCircuit size={20} /> },
    { to: '/analytics', label: 'Analytics', icon: <LineChart size={20} /> },
  ];

  return (
    <div className={`flex h-screen font-sans overflow-hidden relative ${isDark ? 'bg-[#020617] text-slate-200' : 'bg-[#F1F5F9] text-slate-800'}`}>
      {/* Background radial gradients */}
      {isDark && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/15 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[100px] mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] mix-blend-screen" />
        </div>
      )}

      <div className="flex w-full h-full z-10 relative">
        {/* Sidebar for Desktop */}
        <aside className={`w-64 border-r hidden md:flex flex-col transition-colors ${
          isDark ? 'bg-slate-900/60 backdrop-blur-xl border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className={`p-6 border-b transition-colors ${isDark ? 'border-slate-800/50' : 'border-slate-100'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'bg-indigo-500 shadow shadow-indigo-500/20' : 'bg-indigo-600'}`}>
                  <span className="text-white font-bold text-xs uppercase">SF</span>
                </div>
                <h1 className={`text-xl font-bold tracking-tight uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>StudyFlow</h1>
              </div>
              <button onClick={toggleTheme} className={`p-2 rounded-full ${isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}>
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
          
          <nav className="flex-1 px-4 py-4 space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">Main Modules</div>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-colors ${
                    isActive 
                      ? 'bg-indigo-500/20 text-indigo-300' 
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`
                }
              >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

          <div className="p-4 border-t border-slate-800/50">
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50">
              <div className="flex items-center gap-2 mb-4">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full bg-slate-700" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-700" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{user?.displayName}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[10px] font-medium text-slate-500 uppercase">Google Auth</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={signOut}
                className="w-full py-2 bg-slate-900 border border-slate-700 rounded text-sm font-semibold shadow-sm hover:bg-slate-800 text-slate-300 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 sm:p-8 flex-1 max-w-[1024px] mx-auto w-full gap-6"
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 w-full bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 flex justify-around pb-safe">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `flex flex-col items-center justify-center p-3 w-full transition-colors ${
                  isActive ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
                }`
              }
            >
            {item.icon}
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      </div>
    </div>
  );
}
