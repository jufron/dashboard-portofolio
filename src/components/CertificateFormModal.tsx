import React from "react";
import { X, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Certificate } from "../types";

interface CertificateFormModalProps {
  certFormOpen: boolean;
  setCertFormOpen: (open: boolean) => void;
  editingCert: Certificate | null;
  handleCertSubmit: (e: React.FormEvent) => void;
  certTitle: string;
  setCertTitle: (title: string) => void;
  certIssuer: string;
  setCertIssuer: (issuer: string) => void;
  certIssueDate: string;
  setCertIssueDate: (date: string) => void;
  certCredentialUrl: string;
  setCertCredentialUrl: (url: string) => void;
  certImageUrl: string;
  setCertImageUrl: (url: string) => void;
  setSidebarUploadOpen: (open: boolean) => void;
  certDescription: string;
  setCertDescription: (desc: string) => void;
}

export const CertificateFormModal: React.FC<CertificateFormModalProps> = ({
  certFormOpen,
  setCertFormOpen,
  editingCert,
  handleCertSubmit,
  certTitle,
  setCertTitle,
  certIssuer,
  setCertIssuer,
  certIssueDate,
  setCertIssueDate,
  certCredentialUrl,
  setCertCredentialUrl,
  certImageUrl,
  setCertImageUrl,
  setSidebarUploadOpen,
  certDescription,
  setCertDescription,
}) => {
  return (
    <AnimatePresence>
      {certFormOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCertFormOpen(false)}
              className="absolute inset-0 bg-slate-950/60"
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
                        {editingCert ? "Edit Kredensial Sertifikat" : "Tambah Sertifikat Baru"}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1 font-mono">Durable schema-aware entity loader</p>
                    </div>
                    <button onClick={() => setCertFormOpen(false)} className="p-1 cursor-pointer">
                      <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
                    </button>
                  </div>

                  <form onSubmit={handleCertSubmit} className="flex-1 p-6 space-y-6">
                    
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        JUDUL SERTIFIKAT <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={certTitle}
                        onChange={(e) => setCertTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-white"
                        placeholder="Contoh: Associate Cloud Engineer"
                        id="cert-title-input"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                          ISSUER (Lembaga Penerbit) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={certIssuer}
                          onChange={(e) => setCertIssuer(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-955 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                          placeholder="Contoh: Google Cloud"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                          TANGGAL PENERBITAN <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={certIssueDate}
                          onChange={(e) => setCertIssueDate(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        URL KREDENSIAL VERIFIKASI (Tautan luar)
                      </label>
                      <input
                        type="url"
                        value={certCredentialUrl}
                        onChange={(e) => setCertCredentialUrl(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-[#27272a] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                        placeholder="https://credentials.google.com/check/..."
                      />
                    </div>

                    {/* Attach credential physical photos path */}
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/30">
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        LAMPIRAN BUKTI FISIK SERTIFIKAT (URL/Foto)
                      </label>
                      
                      <div className="flex gap-3 mb-3">
                        <input
                          type="text"
                          value={certImageUrl}
                          onChange={(e) => setCertImageUrl(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                          placeholder="https://images.unsplash.com/photo-..."
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSidebarUploadOpen(true);
                            localStorage.setItem("upload_destination_target", "certificate_image");
                          }}
                          className="px-3.5 py-2 bg-indigo-600 font-medium hover:bg-indigo-500 rounded-xl text-white text-xs flex items-center gap-1 transition cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload Bukti
                        </button>
                      </div>
                      
                      {certImageUrl && (
                        <div className="relative h-32 w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                          <img 
                            src={certImageUrl} 
                            alt="Pratinjau sertifikat fisik" 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={() => setCertImageUrl("")}
                            className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white text-xs cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        RINGKASAN KOMPETENSI / DESKRIPSI
                      </label>
                      <textarea
                        rows={3}
                        value={certDescription}
                        onChange={(e) => setCertDescription(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-955 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm resize-none text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                        placeholder="Jelaskan bidang kompetensi yang diverifikasi..."
                      />
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-4 border-t border-slate-200 dark:border-[#27272a] flex gap-3">
                      <button
                        type="button"
                        onClick={() => setCertFormOpen(false)}
                        className="w-1/3 py-3 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition cursor-pointer text-slate-705 dark:text-slate-300"
                      >
                        Batalkan
                      </button>
                      <button
                        type="submit"
                        className="w-2/3 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition hover:-translate-y-0.5 cursor-pointer"
                        id="cert-submit-btn"
                      >
                        Simpan Sertifikat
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
