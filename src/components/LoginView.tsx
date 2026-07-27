import React from "react";
import { Sparkles, AlertCircle, User, RefreshCw, ArrowRight, Sun, Moon } from "lucide-react";
import { motion } from "motion/react";

interface LoginViewProps {
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  authError: string | null;
  isLoggingIn: boolean;
  handleLogin: (e: React.FormEvent) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  username,
  setUsername,
  password,
  setPassword,
  authError,
  isLoggingIn,
  handleLogin,
  isDarkMode,
  toggleDarkMode,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#09090b] dark:text-[#fafafa] p-6 relative overflow-hidden font-sans">
      {/* Aesthetic background mesh */}
      <div className="absolute top-[-30%] left-[-35%] w-[80%] h-[80%] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-35%] w-[80%] h-[80%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative">
        {/* Logo Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 font-mono text-xs tracking-wider uppercase mb-3 border border-violet-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Secure Admin Console
          </div>
          <h1 className="text-3xl font-bold tracking-tight font-display text-slate-900 dark:text-[#fafafa]">
            PORTFOLIO ADMIN
          </h1>
          <p className="text-sm mt-2 text-slate-500 dark:text-zinc-400">
            Lakukan kontrol penuh atas proyek, sertifikat, dan media aset
          </p>
        </div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#18181b] border border-slate-200 dark:border-[#27272a] rounded-2xl shadow-xl shadow-slate-100 dark:shadow-none p-8"
          id="login-card"
        >
          <form onSubmit={handleLogin} className="space-y-6">
            {authError && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2">
                Username Admin
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm transition-colors duration-150 text-slate-900 dark:text-zinc-100"
                  placeholder="admin"
                  id="admin-username-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2">
                Password Admin
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm transition-colors duration-150 text-slate-900 dark:text-zinc-100"
                placeholder="nq$5.YXB,au+vFb atau admin123"
                id="admin-password-input"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-700 text-white font-medium text-sm transition-all shadow-md shadow-violet-500/10 hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
              id="login-submit-button"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Fill Button */}
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800/60">
            <button
              type="button"
              onClick={() => {
                setUsername("admin");
                setPassword("nq$5.YXB,au+vFb");
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40 hover:bg-violet-100 dark:hover:bg-violet-900/60 border border-violet-200 dark:border-violet-800/40 transition-colors cursor-pointer"
            >
              ⚡ Klik di sini untuk Isi Otomatis Kredensial Default
            </button>
          </div>
        </motion.div>

        {/* Quick-read Credentials Hint */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Kredensial Default: <button type="button" onClick={() => setUsername("admin")} className="text-indigo-500 underline hover:text-indigo-400 cursor-pointer">admin</button> / <button type="button" onClick={() => setPassword("nq$5.YXB,au+vFb")} className="text-indigo-500 underline hover:text-indigo-400 cursor-pointer">nq$5.YXB,au+vFb</button> atau <button type="button" onClick={() => setPassword("admin123")} className="text-indigo-500 underline hover:text-indigo-400 cursor-pointer">admin123</button>
          </p>
        </div>
      </div>

      {/* Floating Darkmode toggler for login face */}
      <button
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
      >
        {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
      </button>
    </div>
  );
};
