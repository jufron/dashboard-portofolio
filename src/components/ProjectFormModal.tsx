import React from "react";
import { X, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Project } from "../types";

interface ProjectFormModalProps {
  projectFormOpen: boolean;
  setProjectFormOpen: (open: boolean) => void;
  editingProject: Project | null;
  handleProjectSubmit: (e: React.FormEvent) => void;
  projTitle: string;
  setProjTitle: (title: string) => void;
  projDescription: string;
  setProjDescription: (desc: string) => void;
  projRepoUrl: string;
  setProjRepoUrl: (url: string) => void;
  projDemoUrl: string;
  setProjDemoUrl: (url: string) => void;
  projThumbnailUrl: string;
  setProjThumbnailUrl: (url: string) => void;
  setSidebarUploadOpen: (open: boolean) => void;
  projTechInput: string;
  setProjTechInput: (input: string) => void;
  addTechTag: () => void;
  removeTechTag: (tech: string) => void;
  projTechnologies: string[];
  setProjTechnologies: (tech: string[]) => void;
  projFeatured: boolean;
  setProjFeatured: (featured: boolean) => void;
  commonTechPresets: string[];
}

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  projectFormOpen,
  setProjectFormOpen,
  editingProject,
  handleProjectSubmit,
  projTitle,
  setProjTitle,
  projDescription,
  setProjDescription,
  projRepoUrl,
  setProjRepoUrl,
  projDemoUrl,
  setProjDemoUrl,
  projThumbnailUrl,
  setProjThumbnailUrl,
  setSidebarUploadOpen,
  projTechInput,
  setProjTechInput,
  addTechTag,
  removeTechTag,
  projTechnologies,
  setProjTechnologies,
  projFeatured,
  setProjFeatured,
  commonTechPresets,
}) => {
  return (
    <AnimatePresence>
      {projectFormOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 overflow-hidden">
            {/* Overlay backcloth */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProjectFormOpen(false)}
              className="absolute inset-0 bg-slate-950/60 transition-opacity"
            />

            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <motion.div 
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.25 }}
                className="pointer-events-auto w-screen max-w-xl"
              >
                <div className="flex h-full flex-col overflow-y-scroll bg-white dark:bg-slate-900 shadow-xl border-l border-slate-200 dark:border-slate-800">
                  <div className="p-6 border-b border-slate-200 dark:border-[#27272a] flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {editingProject ? "Edit Proyek Portofolio" : "Tambah Proyek Baru"}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">Lengkapi form di bawah untuk memperbarui item proyek database Anda</p>
                    </div>
                    <button 
                      onClick={() => setProjectFormOpen(false)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
                    </button>
                  </div>

                  <form onSubmit={handleProjectSubmit} className="flex-1 p-6 space-y-6">
                    
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        NAMA / JUDUL PROYEK <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-white"
                        placeholder="Contoh: Website E-Commerce API"
                        id="project-title-input"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        DESKRIPSI PROYEK <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={projDescription}
                        onChange={(e) => setProjDescription(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-955 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-[#27272a] text-sm focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-white resize-none"
                        placeholder="Jelaskan detail apa yang Anda buat, masalah yang diselesaikan..."
                        id="project-desc-textarea"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                          REPOSITORI URL (GitHub dll.)
                        </label>
                        <input
                          type="url"
                          value={projRepoUrl}
                          onChange={(e) => setProjRepoUrl(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-[#27272a] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                          placeholder="https://github.com/user/repo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                          LIVE DEMO URL / TAMPILAN
                        </label>
                        <input
                          type="url"
                          value={projDemoUrl}
                          onChange={(e) => setProjDemoUrl(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-55 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-[#27272a] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                          placeholder="https://myproject.com"
                        />
                      </div>
                    </div>

                    {/* Thumbnail Image section */}
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/30">
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
                        Gambar Thumbnail Proyek
                      </label>
                      
                      <div className="flex gap-3 mb-3">
                        <input
                          type="text"
                          value={projThumbnailUrl}
                          onChange={(e) => setProjThumbnailUrl(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                          placeholder="https://images.unsplash.com/photo-..."
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSidebarUploadOpen(true);
                            localStorage.setItem("upload_destination_target", "project_thumbnail");
                          }}
                          className="px-3.5 py-2 bg-indigo-600 font-medium hover:bg-indigo-500 rounded-xl text-white text-xs flex items-center gap-1 transition cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload Foto
                        </button>
                      </div>
                      
                      {projThumbnailUrl && (
                        <div className="relative h-28 w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                          <img 
                            src={projThumbnailUrl} 
                            alt="Pratinjau thumbnail" 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={() => setProjThumbnailUrl("")}
                            className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white text-xs cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Interactive Technologies tags */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        TEKNOLOGI YANG DIGUNAKAN (Gunakan enter / preset di bawah)
                      </label>
                      <div className="flex gap-2 mb-2.5">
                        <input
                          type="text"
                          placeholder="Ketik tag (contoh: Flutter) lalu tekan Tambah"
                          value={projTechInput}
                          onChange={(e) => setProjTechInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addTechTag();
                            }
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={addTechTag}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-sm font-medium transition cursor-pointer"
                        >
                          Tambah
                        </button>
                      </div>

                      {/* Presets List */}
                      <div className="mb-3">
                        <p className="text-[10px] text-slate-400 font-mono mb-1.5 uppercase tracking-wide">Preset Populer Quick Tag:</p>
                        <div className="flex flex-wrap gap-1">
                          {commonTechPresets.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => {
                                if (!projTechnologies.includes(tag)) {
                                  setProjTechnologies([...projTechnologies, tag]);
                                }
                              }}
                              className="px-2 py-0.5 rounded bg-slate-105 hover:bg-indigo-50 dark:bg-slate-950 dark:hover:bg-indigo-950/45 text-[10px] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-[#27272a] border-dashed cursor-pointer"
                            >
                              + {tag}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Selected tags */}
                      {projTechnologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 p-3 rounded-xl border border-slate-105 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                          {projTechnologies.map((t, index) => (
                            <span 
                              key={index} 
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/55 text-indigo-700 dark:text-indigo-400 text-xs font-mono"
                            >
                              {t}
                              <button type="button" onClick={() => removeTechTag(t)} className="text-indigo-450 hover:text-indigo-950 font-bold cursor-pointer">
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Featured Project Switcher */}
                    <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-105 dark:border-[#27272a]">
                      <div>
                        <p className="text-xs font-semibold text-slate-750 text-slate-800 dark:text-slate-300">UTAMAKAN PROYEK INI (FEATURED)</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Tandai proyek agar diposisikan paling atas dan diberi lambang khusus</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={projFeatured}
                        onChange={(e) => setProjFeatured(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded cursor-pointer"
                      />
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-4 border-t border-slate-200 dark:border-[#27272a] flex gap-3">
                      <button
                        type="button"
                        onClick={() => setProjectFormOpen(false)}
                        className="w-1/3 py-3 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-55 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition cursor-pointer text-slate-700 dark:text-slate-300"
                      >
                        Batalkan
                      </button>
                      <button
                        type="submit"
                        className="w-2/3 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-md shadow-indigo-600/10 hover:-translate-y-0.5 cursor-pointer"
                        id="project-submit-btn"
                      >
                        Simpan Proyek
                      </button>
                    </div>

                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
