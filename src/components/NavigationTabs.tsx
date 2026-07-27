import React from "react";
import { FolderGit2, Award, Settings, X } from "lucide-react";

interface NavigationTabsProps {
  activeTab: "projects" | "certificates" | "settings" | "utility";
  setActiveTab: (tab: "projects" | "certificates" | "settings" | "utility") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <section className="bg-white dark:bg-[#18181b] border-b border-slate-200 dark:border-[#27272a] px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Main Module Selection */}
        <nav className="flex space-x-1 bg-slate-100 dark:bg-[#09090b] p-1 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === "projects" ? "bg-white dark:bg-[#1e1b4b] text-slate-900 dark:text-[#c4b5fd] border-b-2 border-slate-900 dark:border-[#8b5cf6] shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-[#a78bfa]"}`}
            id="projects-tab-btn"
          >
            <FolderGit2 className="w-4 h-4" />
            Proyek
          </button>
          <button
            onClick={() => setActiveTab("certificates")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === "certificates" ? "bg-white dark:bg-[#1e1b4b] text-slate-900 dark:text-[#c4b5fd] border-b-2 border-slate-900 dark:border-[#8b5cf6] shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-[#a78bfa]"}`}
            id="certs-tab-btn"
          >
            <Award className="w-4 h-4" />
            Sertifikat
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === "settings" ? "bg-white dark:bg-[#1e1b4b] text-slate-900 dark:text-[#c4b5fd] border-b-2 border-slate-900 dark:border-[#8b5cf6] shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-[#a78bfa]"}`}
            id="settings-tab-btn"
          >
            <Settings className="w-4 h-4" />
            Pengaturan Profil
          </button>
        </nav>

        {/* Quick search filter */}
        {activeTab !== "settings" && activeTab !== "utility" && (
          <div className="w-full sm:w-64 relative">
            <input
              type="text"
              placeholder="Cari..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-2 rounded-xl bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] transition-colors text-slate-900 dark:text-zinc-100"
              id="search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
