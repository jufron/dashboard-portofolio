import React from "react";
import { X, Upload, AlertCircle, Check, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PortfolioSettings } from "../types";

interface AssetUploadDrawerProps {
  sidebarUploadOpen: boolean;
  setSidebarUploadOpen: (open: boolean) => void;
  handleDrag: (e: React.DragEvent) => void;
  dragActive: boolean;
  handleDrop: (e: React.DragEvent, callback?: (url: string) => void) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>, callback?: (url: string) => void) => void;
  setProjThumbnailUrl: (url: string) => void;
  setCertImageUrl: (url: string) => void;
  settings: PortfolioSettings | null;
  setSettings: (settings: PortfolioSettings) => void;
  isUploading: boolean;
  uploadError: string | null;
  uploadedUrl: string | null;
  setUploadedUrl: (url: string | null) => void;
}

export const AssetUploadDrawer: React.FC<AssetUploadDrawerProps> = ({
  sidebarUploadOpen,
  setSidebarUploadOpen,
  handleDrag,
  dragActive,
  handleDrop,
  handleFileChange,
  setProjThumbnailUrl,
  setCertImageUrl,
  settings,
  setSettings,
  isUploading,
  uploadError,
  uploadedUrl,
  setUploadedUrl,
}) => {
  return (
    <AnimatePresence>
      {sidebarUploadOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 overflow-hidden">
            {/* background shadow */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarUploadOpen(false)}
              className="absolute inset-0 bg-slate-950/60"
            />

            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                className="pointer-events-auto w-screen max-w-md"
              >
                <div className="flex h-full flex-col bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#27272a]">
                    <div>
                      <h3 className="font-bold tracking-tight text-slate-955 dark:text-white">Upload Aset Portofolio</h3>
                      <p className="text-[10px] text-slate-400 font-mono">Bypass storage and local database assets bucket</p>
                    </div>
                    <button onClick={() => setSidebarUploadOpen(false)} className="cursor-pointer">
                      <X className="w-5 h-5 text-slate-400 hover:text-slate-655" />
                    </button>
                  </div>

                  <div className="flex-1 py-6 space-y-6">
                    
                    {/* Drag & Drop Area container */}
                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={(e) => {
                        const dest = localStorage.getItem("upload_destination_target");
                        if (dest === "project_thumbnail") {
                          handleDrop(e, setProjThumbnailUrl);
                        } else if (dest === "certificate_image") {
                          handleDrop(e, setCertImageUrl);
                        } else if (settings && dest === "profile_avatar") {
                          handleDrop(e, (url) => setSettings({ ...settings, avatar_url: url }));
                        } else {
                          handleDrop(e);
                        }
                        localStorage.removeItem("upload_destination_target");
                      }}
                      className={`border-2 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[220px] transition-all cursor-pointer ${dragActive ? "border-indigo-500 bg-indigo-500/5" : "border-slate-305 dark:border-slate-800 bg-slate-55 dark:bg-slate-950/30 hover:bg-slate-100/40"}`}
                      onClick={() => document.getElementById("independent-file-picker")?.click()}
                    >
                      <Upload className="w-8 h-8 text-indigo-500 mb-3" />
                      <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">Tarik & lepas file foto di sini</span>
                      <span className="text-xs text-slate-400 mt-1">atau klik untuk menelusuri dari folder</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-4 leading-none uppercase">PNG, JPG, JPEG (Max. 10MB)</span>
                      
                      <input 
                        id="independent-file-picker"
                        type="file" 
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const dest = localStorage.getItem("upload_destination_target");
                          if (dest === "project_thumbnail") {
                            handleFileChange(e, setProjThumbnailUrl);
                          } else if (dest === "certificate_image") {
                            handleFileChange(e, setCertImageUrl);
                          } else if (settings && dest === "profile_avatar") {
                            handleFileChange(e, (url) => setSettings({ ...settings, avatar_url: url }));
                          } else {
                            handleFileChange(e);
                          }
                          localStorage.removeItem("upload_destination_target");
                        }}
                      />
                    </div>

                    {/* Loading status wrapper */}
                    {isUploading && (
                      <div className="flex items-center justify-center gap-2 text-sm text-indigo-650 p-2 text-indigo-505 font-mono">
                        <RefreshCw className="w-4 h-4 animate-spin text-indigo-505" />
                        <span>Mengunggah file ke data server...</span>
                      </div>
                    )}

                    {uploadError && (
                      <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-950/40 bg-red-55 dark:bg-red-950/20 text-red-750 dark:text-red-400 text-xs flex gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{uploadError}</span>
                      </div>
                    )}

                    {uploadedUrl && (
                      <div className="p-4 rounded-xl border border-emerald-250 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 text-xs space-y-3">
                        <div className="flex items-center gap-1.5 font-bold">
                          <Check className="w-4 h-4 text-emerald-500" />
                          <span>UNGGAH SELESAI / BERHASIL!</span>
                        </div>
                        
                        <p className="font-mono text-[10px] break-all p-2 rounded bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800">
                          {uploadedUrl}
                        </p>

                        <button 
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(uploadedUrl);
                            alert("URL Aset disalin ke papan klip!");
                          }}
                          className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition cursor-pointer"
                        >
                          Salin URL Aset
                        </button>
                      </div>
                    )}

                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button 
                      onClick={() => {
                        setSidebarUploadOpen(false);
                        setUploadedUrl(null);
                      }}
                      className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-sm font-medium text-slate-700 dark:text-slate-405 cursor-pointer dark:text-slate-400"
                    >
                      Selesai / Tutup Panel
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>

          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
