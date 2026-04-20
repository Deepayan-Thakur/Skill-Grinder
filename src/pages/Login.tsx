import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { LogIn } from 'lucide-react';

export default function Login() {
  const { signIn } = useAuth();

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background radial gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full bg-slate-900/60 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-slate-800 relative z-10"
      >
        <div className="text-center mb-10 mt-4">
          <div className="w-16 h-16 bg-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-6 transform -rotate-3 border border-indigo-400/30 shadow-lg shadow-indigo-500/20">
            <span className="text-white font-bold text-2xl tracking-tighter uppercase">SF</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2 uppercase">StudyFlow</h1>
          <p className="text-slate-400 font-medium text-sm px-4">Track your DSA and Aptitude progress with analytics and contributions.</p>
        </div>

        <button 
          onClick={signIn}
          className="w-full flex items-center justify-center gap-3 bg-indigo-600 text-white rounded-xl py-3.5 px-4 font-bold hover:bg-indigo-500 transition-colors shadow shadow-indigo-600/20"
        >
          <LogIn size={20} />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
}
