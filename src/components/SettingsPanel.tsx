import React from "react";
import { Upload, Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion } from "motion/react";
import { PortfolioSettings } from "../types";

interface SettingsPanelProps {
  settings: PortfolioSettings;
  setSettings: (settings: PortfolioSettings) => void;
  handleSettingsSubmit: (e: React.FormEvent) => void;
  setSidebarUploadOpen: (open: boolean) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  setSettings,
  handleSettingsSubmit,
  setSidebarUploadOpen,
}) => {
  return (
    <motion.div
      key="settings-panel"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-[#fafafa]">
            Pengaturan Profil Kontak & Sosial
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Sesuaikan detail profil yang akan dipublikasikan ke portfolio publik Anda
          </p>
        </div>
      </div>

      <form onSubmit={handleSettingsSubmit} className="space-y-6">
        {/* Block A: General bio card */}
        <div className="bg-white dark:bg-[#18181b] border border-slate-200 dark:border-[#27272a] rounded-2xl p-6 space-y-5">
          <h3 className="font-bold font-display text-sm uppercase tracking-wider text-slate-400 dark:text-zinc-500">DETAIL UTAMA</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Nama Portofolio
              </label>
              <input
                type="text"
                required
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                placeholder="Nama Anda"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                URL Avatar / Foto Profil
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={settings.avatar_url || ""}
                  onChange={(e) => setSettings({ ...settings, avatar_url: e.target.value })}
                  className="w-full flex-1 px-3.5 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="Photo URL"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSidebarUploadOpen(true);
                    localStorage.setItem("upload_destination_target", "profile_avatar");
                  }}
                  className="px-3.5 py-2 bg-slate-105 bg-slate-100 hover:bg-slate-200 dark:bg-[#27272a] dark:hover:bg-[#3f3f46] rounded-xl text-slate-650 hover:text-slate-905 text-sm font-medium transition-colors border border-transparent dark:border-[#3f3f46] dark:text-[#d4d4d8] cursor-pointer"
                  title="Upload Foto"
                >
                  <Upload className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
              Ringkasan Biografi (Bio)
            </label>
            <textarea
              rows={3}
              value={settings.bio}
              onChange={(e) => setSettings({ ...settings, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors resize-none"
              placeholder="Ceritakan tentang diri Anda..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Email Kontak (Email)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="developer@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Nomor Telepon
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.phone || ""}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="+62 8xx..."
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Lokasi Domisili
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.location || ""}
                  onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="Jakarta, Indonesia"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Block B: Social link card */}
        <div className="bg-white dark:bg-[#18181b] border border-slate-200 dark:border-[#27272a] rounded-2xl p-6 space-y-4">
          <h3 className="font-bold font-display text-sm uppercase tracking-wider text-slate-400 dark:text-zinc-500">AKSES MEDIA SOSIAL</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2 whitespace-nowrap">
                Profil GitHub URL
              </label>
              <div className="relative">
                <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.socials?.github || ""}
                  onChange={(e) => setSettings({
                    ...settings,
                    socials: { ...settings.socials, github: e.target.value }
                  })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="https://github.com/username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Profil LinkedIn URL
              </label>
              <div className="relative">
                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.socials?.linkedin || ""}
                  onChange={(e) => setSettings({
                    ...settings,
                    socials: { ...settings.socials, linkedin: e.target.value }
                  })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Profil Twitter/X URL
              </label>
              <div className="relative">
                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.socials?.twitter || ""}
                  onChange={(e) => setSettings({
                    ...settings,
                    socials: { ...settings.socials, twitter: e.target.value }
                  })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="https://twitter.com/username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-2">
                Profil Instagram URL
              </label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.socials?.instagram || ""}
                  onChange={(e) => setSettings({
                    ...settings,
                    socials: { ...settings.socials, instagram: e.target.value }
                  })}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-[#09090b] border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-violet-500 dark:focus:border-[#8b5cf6] text-slate-900 dark:text-zinc-100 transition-colors"
                  placeholder="https://instagram.com/username"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-slate-905 bg-slate-900 dark:bg-violet-605 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-md shadow-violet-600/10 pointer-events-auto cursor-pointer"
            id="save-settings-btn"
          >
            Simpan Pengaturan
          </button>
        </div>

      </form>
    </motion.div>
  );
};
