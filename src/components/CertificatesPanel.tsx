import React from "react";
import { Award, Plus, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { Certificate } from "../types";

interface CertificatesPanelProps {
  filteredCerts: Certificate[];
  openCertForm: (cert?: Certificate | null) => void;
  handleDeleteCert: (id: string) => void;
}

export const CertificatesPanel: React.FC<CertificatesPanelProps> = ({
  filteredCerts,
  openCertForm,
  handleDeleteCert,
}) => {
  return (
    <motion.div
      key="certificates-panel"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-[#fafafa]">
            Kredensial & Sertifikat Profesional
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Manajemen kredensial dan lampiran fisik sertifikat portofolio Anda
          </p>
        </div>
        <button
          onClick={() => openCertForm()}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-605 bg-violet-600 text-white font-medium hover:bg-violet-700 text-sm transition-all shadow-md shadow-violet-600/10 hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
          id="add-cert-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Sertifikat</span>
        </button>
      </div>

      {/* Cert Grid */}
      {filteredCerts.length === 0 ? (
        <div className="border border-dashed border-slate-300 dark:border-[#27272a] rounded-2xl p-12 text-center bg-white dark:bg-[#18181b]">
          <Award className="w-12 h-12 text-slate-350 dark:text-zinc-700 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-700 dark:text-zinc-300">Belum Ada Kredensial</h3>
          <p className="text-sm text-slate-400 dark:text-zinc-500 mt-1">Simpan sertifikat kompetensi Anda dengan menekan tombol Tambah Sertifikat</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCerts.map((c) => (
            <div 
              key={c.id} 
              className="bg-white dark:bg-[#18181b] border border-slate-200 dark:border-[#27272a] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row hover:dark:border-[#3f3f46]"
            >
              {/* Left photo box */}
              <div className="w-full sm:w-1/3 min-h-[140px] relative bg-slate-100 dark:bg-[#09090b] overflow-hidden">
                <img 
                  src={c.image_url} 
                  alt={c.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

               {/* Right Content details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-[#1e1b4b]/60 border border-transparent dark:border-[#8b5cf6]/20 text-indigo-700 dark:text-[#c4b5fd] text-[10px] font-bold uppercase tracking-wider">
                      {c.issuer}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono">
                      {c.issue_date}
                    </span>
                  </div>

                  <h3 className="font-bold tracking-tight text-slate-900 dark:text-[#fafafa] text-base">
                    {c.title}
                  </h3>

                  <p className="text-slate-500 dark:text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                    {c.description}
                  </p>
                </div>

                {/* Options action links */}
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#27272a] flex items-center justify-between text-xs">
                  {c.credential_url ? (
                    <a 
                      href={c.credential_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-[#c4b5fd] font-medium flex items-center gap-1"
                    >
                      Verifikasi Kredensial
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-350 dark:text-zinc-550 font-mono">ID: {c.id}</span>
                  )}

                  <div className="flex gap-2">
                    <button 
                      onClick={() => openCertForm(c)}
                      className="p-1 px-2.5 rounded bg-slate-55 bg-slate-50 hover:bg-slate-100 dark:bg-[#27272a] dark:text-[#d4d4d8] dark:hover:bg-[#3f3f46] text-slate-655 hover:text-slate-900 text-[10px] font-medium transition-colors border border-transparent dark:border-[#3f3f46] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteCert(c.id)}
                      className="p-1 px-2.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:text-red-400 dark:hover:text-red-350 text-red-600 hover:text-red-500 text-[10px] font-medium rounded transition-colors cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
