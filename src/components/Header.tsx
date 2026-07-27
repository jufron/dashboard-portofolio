import React from "react";
import { Cloud, Cpu, RefreshCw, Terminal, Upload, Sun, Moon, LogOut } from "lucide-react";
import { SystemStatus } from "../types";

interface HeaderProps {
  status: SystemStatus | null;
  isRefreshingStatus: boolean;
  fetchStatus: () => void;
  setSidebarUploadOpen: (open: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  handleLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  status,
  isRefreshingStatus,
  fetchStatus,
  setSidebarUploadOpen,
  isDarkMode,
  toggleDarkMode,
  handleLogout,
}) => {
  return (
    <header className="border-b border-slate-200 dark:border-[#27272a] bg-white dark:bg-[#09090b]/80 backdrop-blur sticky top-0 z-40 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg font-display">
            J
          </div>
          <div>
            <h1 className="text-lg font-bold font-display tracking-tight text-slate-905">
              Jufron Dev Admin
            </h1>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">
              Portfolio Control Hub
            </p>
          </div>
        </div>

        {/* Database System Connectivity Indicator */}
        <div className="flex flex-wrap items-center gap-3">
          {status ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-400 text-xs font-mono">
              {status.supabaseConnected ? (
                <Cloud className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              ) : (
                <Cpu className="w-3.5 h-3.5 text-blue-500" />
              )}
              <span>Engine: {status.activeEngine}</span>
            </div>
          ) : (
            <div className="w-32 h-6 bg-slate-100 dark:bg-[#18181b] animate-pulse rounded-full" />
          )}

          <button 
            onClick={fetchStatus}
            title="Refresh status konektifitas database"
            className={`p-1.5 rounded-full bg-slate-150 hover:bg-slate-200 dark:bg-[#18181b] hover:dark:bg-[#27272a] border border-transparent dark:border-[#27272a] transition-all cursor-pointer ${isRefreshingStatus ? "opacity-40 pointer-events-none" : ""}`}
            id="refresh-status-btn"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${isRefreshingStatus ? "animate-spin" : ""}`} />
          </button>

          {/* Quick Upload Panel Opener */}
          <button 
            onClick={() => setSidebarUploadOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-medium transition-all shadow-md shadow-violet-600/10 cursor-pointer"
            id="upload-asset-btn"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Aset</span>
          </button>

          {/* Theme & Log-out */}
          <div className="h-4 w-px bg-slate-200 dark:bg-[#27272a] mx-1 hidden sm:block" />

          <button
            onClick={toggleDarkMode}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-[#18181b] text-slate-500 transition-colors cursor-pointer"
            title="Ganti Tema"
            id="toggle-theme-btn"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <button
            onClick={handleLogout}
            className="p-1.5 text-red-500 hover:text-red-650 dark:text-red-400 dark:hover:text-red-350 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
            title="Keluar / Logout"
            id="logout-button"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
