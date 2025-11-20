import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, AlertCircle, ArrowLeft } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim() === 'za') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleBack = () => {
    window.location.hash = ''; // Clear hash
    window.location.reload(); // Reload to force view change or trigger hashchange event manually in App
  };

  return (
    <div className="min-h-screen w-full bg-dark-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
      >
        <button 
          onClick={handleBack}
          className="absolute top-6 left-6 text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors z-20"
        >
          <ArrowLeft size={16} /> Back to Website
        </button>

        {/* Header */}
        <div className="text-center mb-10 mt-8">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
            <Lock className="text-neon-blue" size={24} />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Admin Access</h1>
          <p className="text-gray-400 text-sm">Enter the secure access key to continue.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="relative">
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Enter Secret Key"
              className={`w-full bg-black/50 border ${error ? 'border-red-500' : 'border-white/10'} rounded-xl px-5 py-4 text-white text-center text-lg tracking-widest focus:outline-none focus:border-neon-blue transition-colors`}
              autoFocus
            />
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500"
              >
                <AlertCircle size={20} />
              </motion.div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-black font-bold py-4 rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,243,255,0.2)] flex items-center justify-center gap-2"
          >
            Unlock Dashboard <ArrowRight size={18} />
          </button>
        </form>

        {/* Error Message Toast */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center text-red-400 text-sm font-medium"
          >
            Access Denied. Invalid Key.
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminLogin;