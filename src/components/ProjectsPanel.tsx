import React from "react";
import { FolderGit2, Plus, Sparkles, Edit, Trash, Github, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { Project } from "../types";

interface ProjectsPanelProps {
  filteredProjects: Project[];
  openProjectForm: (project?: Project | null) => void;
  handleDeleteProject: (id: string) => void;
}

export const ProjectsPanel: React.FC<ProjectsPanelProps> = ({
  filteredProjects,
  openProjectForm,
  handleDeleteProject,
}) => {
  return (
    <motion.div
      key="projects-panel"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-[#fafafa]">
            Daftar Proyek / Portofolio
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Menampilkan {filteredProjects.length} proyek dari database Anda
          </p>
        </div>
        <button
          onClick={() => openProjectForm()}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-605 bg-violet-600 text-white font-medium hover:bg-violet-700 text-sm transition-all shadow-md shadow-violet-600/10 hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
          id="add-project-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Proyek</span>
        </button>
      </div>

       {/* Desktop / Mobile Grid of Projects */}
      {filteredProjects.length === 0 ? (
        <div className="border border-dashed border-slate-300 dark:border-[#27272a] rounded-2xl p-12 text-center bg-white dark:bg-[#18181b]">
          <FolderGit2 className="w-12 h-12 text-slate-350 dark:text-zinc-700 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-700 dark:text-zinc-300">Belum Ada Proyek</h3>
          <p className="text-sm text-slate-400 dark:text-zinc-500 mt-1">Coba tambahkan proyek portofolio baru dengan menekan tombol Tambah Proyek</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div 
              key={p.id}
              className="group relative bg-white dark:bg-[#18181b] border border-slate-200 dark:border-[#27272a] rounded-2xl overflow-hidden hover:shadow-lg dark:hover:border-[#3f3f46] hover:-translate-y-0.5 transition-all duration-255"
            >
              {/* Image box */}
              <div className="h-44 overflow-hidden relative bg-slate-100 dark:bg-[#09090b]">
                {p.featured && (
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold tracking-wider uppercase shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    FEATURED
                  </div>
                )}
                <img 
                  src={p.thumbnail_url} 
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay Controls */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => openProjectForm(p)}
                    className="p-2 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-50 shadow text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    title="Edit"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProject(p.id)}
                    className="p-2 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white shadow text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    title="Hapus"
                  >
                    <Trash className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>

               {/* Detail box */}
              <div className="p-5 space-y-3.5">
                <div>
                  <h3 className="font-bold tracking-tight font-display text-base text-slate-900 dark:text-[#fafafa] line-clamp-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono dark:text-zinc-550">
                    ID: {p.id}
                  </p>
                </div>

                <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-3 leading-relaxed min-h-[50px]">
                  {p.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {p.technologies && p.technologies.map((t, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#27272a] text-[10px] font-mono text-slate-600 dark:text-[#d4d4d8] border border-transparent dark:border-[#3f3f46]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links Footer block */}
                <div className="pt-4 border-t border-slate-100 dark:border-[#27272a] flex items-center justify-between text-xs font-medium">
                  {p.repo_url ? (
                    <a 
                      href={p.repo_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-[#a78bfa] flex items-center gap-1"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Repository
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-350 dark:text-zinc-650">No Repo</span>
                  )}

                  {p.demo_url ? (
                    <a 
                      href={p.demo_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-indigo-650 dark:text-[#c4b5fd] hover:underline dark:hover:text-[#8b5cf6] flex items-center gap-1"
                    >
                      Live Demo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-350 dark:text-zinc-650">No Demo</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
