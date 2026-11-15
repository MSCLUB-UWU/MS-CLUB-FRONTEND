import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, ArrowRight, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { MicrosoftBanner, MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ScaleIn, FadeIn } from '../../components/common/MotionWrapper';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('charuka.k@msclubuwu.org');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');
  const { login } = useAdminAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide valid credentials.');
      return;
    }

    const success = login(email, password);
    if (success) {
      showToast({
        type: 'success',
        title: 'Authentication Successful',
        message: 'Welcome back to MS Club UWU Admin Console.',
      });
      navigate('/admin');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#070E1C] flex flex-col justify-between text-slate-300 relative overflow-hidden">
      <MicrosoftBanner />

      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      {/* Top bar */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between z-10">
        <Link to="/" className="flex items-center gap-3">
          <div className="p-1 bg-white rounded-xl shadow-xs">
            <img
              src="/logo.png"
              alt="MS Club UWU Official Logo"
              className="h-8 w-auto object-contain"
            />
          </div>
          <span className="font-extrabold text-base text-white tracking-tight">
            MS CLUB <span className="text-[#50E6FF]">UWU</span>
          </span>
        </Link>
        <Link
          to="/"
          className="text-xs text-slate-400 hover:text-white transition-colors"
        >
          ← Return to Public Site
        </Link>
      </div>

      {/* Login Box */}
      <div className="max-w-md w-full mx-auto px-4 z-10 py-10">
        <ScaleIn>
          <div className="bg-[#0B172B] rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="inline-flex p-3 bg-white rounded-2xl shadow-md border border-slate-200"
              >
                <img
                  src="/logo.png"
                  alt="MS Club UWU Official Logo"
                  className="h-12 w-auto object-contain"
                />
              </motion.div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                Admin Portal
              </h1>
              <p className="text-xs text-slate-400">
                Authorized access for UWU Executive Leads and Patrons.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@msclubuwu.org"
                    className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-700 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-700 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="rounded text-[#0078D4]" />
                  <span>Keep session active</span>
                </label>
                <span className="text-[11px] text-cyan-400">SSO Enabled</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Authenticate into Console</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>

            {/* Quick Demo Credential Hint */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                <span>Quick Demo Access:</span>
              </span>
              <div>Pre-filled as: <code className="text-white">charuka.k@msclubuwu.org</code></div>
              <div>Role: Superuser (Central Operations & Telemetry)</div>
            </div>
          </div>
        </ScaleIn>
      </div>

      {/* Bottom Footer */}
      <div className="py-6 text-center text-xs text-slate-500 border-t border-slate-900 z-10">
        UWU-MS-CORE v2.4 • Production Cluster [Passara Datacenter / Azure Southeast Asia]
      </div>
    </div>
  );
};
