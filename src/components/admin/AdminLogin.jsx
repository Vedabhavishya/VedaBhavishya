import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Database, Eye, EyeOff, Lock, LogIn } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import AmbientBackground from '../AmbientBackground';

export default function AdminLogin() {
  const {
    data: { profile },
    login,
  } = usePortfolio();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    setSubmitting(true);
    setError('');
    const result = await login(username, password);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <AmbientBackground />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        {/* Back link */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#9e9fb6] transition-colors hover:text-violet-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Portfolio
        </Link>

        {/* Login Card */}
        <div className="glass-card rounded-3xl p-7 shadow-[0_28px_80px_-24px_rgba(109,40,217,0.4)] sm:p-8">
          <div className="mb-6 flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-500/25 via-[#131426] to-blue-500/18 font-display text-base font-bold tracking-wider text-white">
              {profile.initials || 'VB'}
            </span>
            <div>
              <h1 className="font-display text-xl font-semibold text-white">
                Portfolio Admin
              </h1>
              <p className="text-xs text-[#9496ad]">
                Sign in to manage portfolio content
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="mb-1.5 block text-xs font-medium tracking-wide text-[#c8c9db]"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter username"
                className="w-full rounded-xl border border-white/10 bg-[#0a0b13] px-4 py-3 text-sm text-white placeholder-[#686a82] transition-colors focus:border-violet-400/70 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium tracking-wide text-[#c8c9db]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-white/10 bg-[#0a0b13] py-3 pr-11 pl-4 text-sm text-white placeholder-[#686a82] transition-colors focus:border-violet-400/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#82849b] transition-colors hover:text-violet-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/35 bg-rose-500/12 px-3.5 py-2.5 text-xs text-rose-200"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.7)] transition-all hover:opacity-95 disabled:opacity-65"
            >
              <LogIn className="h-4 w-4" />
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Server database note */}
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-3.5 text-[11.5px] leading-relaxed text-[#b5b7cc]">
            <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" />
            <p>
              Protected by your server-side SQLite database with salted password
              hashing and HttpOnly sessions. Changes save directly to the live
              database for all visitors.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#75778f]">
            <Lock className="h-3 w-3" />
            <span>No public signup or registration</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
