/**
 * @file App.tsx
 * @description Komponen utama aplikasi Admin Dashboard Portofolio.
 * Dirancang agar bersih dan mudah dibaca dengan membagi seluruh status data kompleks,
 * validasi otorisasi JWT, operasi CRUD, dan asset file uploader ke dalam Custom Hooks modular.
 */

import React, { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { SystemStatus } from "./types";
import { ApiService } from "./services/api";

// Import Custom Hooks Modular
import { useAuth } from "./hooks/useAuth";
import { useProjects } from "./hooks/useProjects";
import { useCertificates } from "./hooks/useCertificates";
import { useSettings } from "./hooks/useSettings";
import { useUpload } from "./hooks/useUpload";

// Import Sub-Komponen Elemen UI
import { LoginView } from "./components/LoginView";
import { Header } from "./components/Header";
import { NavigationTabs } from "./components/NavigationTabs";
import { ProjectsPanel } from "./components/ProjectsPanel";
import { CertificatesPanel } from "./components/CertificatesPanel";
import { SettingsPanel } from "./components/SettingsPanel";
import { ProjectFormModal } from "./components/ProjectFormModal";
import { CertificateFormModal } from "./components/CertificateFormModal";
import { AssetUploadDrawer } from "./components/AssetUploadDrawer";

export default function App() {
  /* =========================================================================
     1. GLOBAL STATES & STATUS INDICATORS
     ========================================================================= */
  const [activeTab, setActiveTab] = useState<"projects" | "certificates" | "settings" | "utility">("projects");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Indikator Status & Hubungan Database (active engine: SQLite/Supabase)
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [isRefreshingStatus, setIsRefreshingStatus] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Preset Pilihan Tag populer untuk kemudahan penginputan proyek
  const commonTechPresets = [
    "React", "Node.js", "Vite", "Express", "Supabase", "Tailwind CSS", 
    "TypeScript", "Next.js", "PostgreSQL", "D3.js", "Recharts", "MongoDB", 
    "Python", "Flutter", "GCP", "Firebase", "Docker", "REST API"
  ];

  /* =========================================================================
     2. DATA SYNC & API SERVICES (CALLBACK HANDLERS)
     ========================================================================= */

  /**
   * Mengambil status kelayakan koneksi Supabase & engine yang aktif saat ini.
   */
  const fetchStatus = useCallback(async () => {
    setIsRefreshingStatus(true);
    try {
      const data = await ApiService.getSystemStatus();
      setStatus(data);
    } catch (e) {
      console.error("Gagal sinkronisasi status konektivitas database:", e);
    } finally {
      setIsRefreshingStatus(false);
    }
  }, []);

  /**
   * Memuat semua jenis entitas secara penuh dari API Backend
   */
  const loadAllData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Ambil daftar proyek
      const projData = await ApiService.getProjects();
      projectHook.setProjects(projData);

      // 2. Ambil daftar sertifikat pengenal kompetensi
      const certData = await ApiService.getCertificates();
      certHook.setCertificates(certData);

      // 3. Ambil setelan biografi & jejaring sosial
      const settingsData = await ApiService.getSettings();
      settingsHook.setSettings(settingsData);
    } catch (e) {
      console.error("Kesalahan fatal saat memuat feeds elemen admin panel:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Callback saat otorisasi sesi berhasil diverifikasi secara penuh
  const handleAuthSuccess = useCallback(async () => {
    await loadAllData();
    await fetchStatus();
  }, [loadAllData, fetchStatus]);

  /* =========================================================================
     3. DELEGATING CORE SERVICES TO CUSTOM HOOKS
     ========================================================================= */
  const authHook = useAuth(handleAuthSuccess);
  const projectHook = useProjects(loadAllData);
  const certHook = useCertificates(loadAllData);
  const settingsHook = useSettings(loadAllData);
  const uploadHook = useUpload(fetchStatus);

  /* =========================================================================
     4. EFFECT HANDLERS (THEME AND SESSION CHECKERS)
     ========================================================================= */
  useEffect(() => {
    // Inisialisasi preferensi skema warna Gelap/Terang
    const storedTheme = localStorage.getItem("dark_mode");
    if (storedTheme === "false") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
    // Periksa status otorisasi JWT admin dari localStorage
    authHook.checkSession();
  }, []);

  const toggleDarkMode = () => {
    const updated = !isDarkMode;
    setIsDarkMode(updated);
    if (updated) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("dark_mode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("dark_mode", "false");
    }
  };

  /* =========================================================================
     5. FILTERING DATA FOR PRESENTATIONAL COMPONENT VIEWS
     ========================================================================= */
  const filteredProjects = projectHook.projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredCerts = certHook.certificates.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.issuer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* =========================================================================
     6. MAIN RENDER ROUTER ENGINE
     ========================================================================= */

  // Jika token otorisasi admin belum tervalidasi, tunjukkan halaman Login
  if (!authHook.isAuthenticated) {
    return (
      <LoginView
        username={authHook.username}
        setUsername={authHook.setUsername}
        password={authHook.password}
        setPassword={authHook.setPassword}
        authError={authHook.authError}
        isLoggingIn={authHook.isLoggingIn}
        handleLogin={authHook.handleLogin}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] flex flex-col font-sans transition-colors duration-200 text-slate-900 dark:text-[#fafafa]">
      
      {/* 6.1. Header Menu Navigasi Otoritas & Integrasi Aset */}
      <Header
        status={status}
        isRefreshingStatus={isRefreshingStatus}
        fetchStatus={fetchStatus}
        setSidebarUploadOpen={uploadHook.setSidebarUploadOpen}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        handleLogout={authHook.handleLogout}
      />

      {/* 6.2. Navigation Tabs (Proyek vs Sertifikat vs Profil Bio) & Quick Search */}
      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* 6.3. Ruang Canvas Utama Panel Informasi Terkait */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {isLoading ? (
          <div className="py-24 text-center">
            <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin mx-auto mb-4" />
            <p className="text-slate-400 text-sm">Mengambil data portofolio...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {/* Navigasi Ke Tab Portofolio Proyek */}
            {activeTab === "projects" && (
              <ProjectsPanel
                filteredProjects={filteredProjects}
                openProjectForm={projectHook.openProjectForm}
                handleDeleteProject={projectHook.handleDeleteProject}
              />
            )}

            {/* Navigasi Ke Tab Dokumen Sertifikasi */}
            {activeTab === "certificates" && (
              <CertificatesPanel
                filteredCerts={filteredCerts}
                openCertForm={certHook.openCertForm}
                handleDeleteCert={certHook.handleDeleteCert}
              />
            )}

            {/* Navigasi Ke Tab Pengaturan Biografi Profil */}
            {activeTab === "settings" && settingsHook.settings && (
              <SettingsPanel
                settings={settingsHook.settings}
                setSettings={settingsHook.setSettings}
                handleSettingsSubmit={settingsHook.handleSettingsSubmit}
                setSidebarUploadOpen={uploadHook.setSidebarUploadOpen}
              />
            )}
          </AnimatePresence>
        )}
      </main>

      {/* 6.4. Kaki Halaman (Footer) */}
      <footer className="border-t border-slate-200 dark:border-[#27272a] bg-white dark:bg-[#09090b] py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-zinc-550">
          <p>
            &copy; 2026 Admin Portofolio. Didukung oleh <span className="font-semibold text-violet-650 text-[#8b5cf6] dark:text-[#8b5cf6]">Vite + React + Express + Supabase</span>
          </p>
          <div className="flex gap-4">
            <span className="font-mono text-[10px] uppercase font-semibold text-emerald-600 dark:text-emerald-400">KONEKSI AMAN</span>
            <a href="/api/projects" target="_blank" className="hover:underline text-indigo-600 dark:text-[#c4b5fd]">REST API Proyek</a>
            <a href="/api/certificates" target="_blank" className="hover:underline text-indigo-600 dark:text-[#c4b5fd]">REST API Sertifikat</a>
          </div>
        </div>
      </footer>

      {/* =========================================================================
         7. SLIDE-OVER MODALS & OVERLAYS INTERACTION CONTAINER
         ========================================================================= */}
      
      {/* 7.1 Form Editor Proyek */}
      <ProjectFormModal
        projectFormOpen={projectHook.projectFormOpen}
        setProjectFormOpen={projectHook.setProjectFormOpen}
        editingProject={projectHook.editingProject}
        handleProjectSubmit={projectHook.handleProjectSubmit}
        projTitle={projectHook.projTitle}
        setProjTitle={projectHook.setProjTitle}
        projDescription={projectHook.projDescription}
        setProjDescription={projectHook.setProjDescription}
        projRepoUrl={projectHook.projRepoUrl}
        setProjRepoUrl={projectHook.setProjRepoUrl}
        projDemoUrl={projectHook.projDemoUrl}
        setProjDemoUrl={projectHook.setProjDemoUrl}
        projThumbnailUrl={projectHook.projThumbnailUrl}
        setProjThumbnailUrl={projectHook.setProjThumbnailUrl}
        setSidebarUploadOpen={uploadHook.setSidebarUploadOpen}
        projTechInput={projectHook.projTechInput}
        setProjTechInput={projectHook.setProjTechInput}
        addTechTag={projectHook.addTechTag}
        removeTechTag={projectHook.removeTechTag}
        projTechnologies={projectHook.projTechnologies}
        setProjTechnologies={projectHook.setProjTechnologies}
        projFeatured={projectHook.projFeatured}
        setProjFeatured={projectHook.setProjFeatured}
        commonTechPresets={commonTechPresets}
      />

      {/* 7.2 Form Editor Sertifikat */}
      <CertificateFormModal
        certFormOpen={certHook.certFormOpen}
        setCertFormOpen={certHook.setCertFormOpen}
        editingCert={certHook.editingCert}
        handleCertSubmit={certHook.handleCertSubmit}
        certTitle={certHook.certTitle}
        setCertTitle={certHook.setCertTitle}
        certIssuer={certHook.certIssuer}
        setCertIssuer={certHook.setCertIssuer}
        certIssueDate={certHook.certIssueDate}
        setCertIssueDate={certHook.setCertIssueDate}
        certCredentialUrl={certHook.certCredentialUrl}
        setCertCredentialUrl={certHook.setCertCredentialUrl}
        certImageUrl={certHook.certImageUrl}
        setCertImageUrl={certHook.setCertImageUrl}
        setSidebarUploadOpen={uploadHook.setSidebarUploadOpen}
        certDescription={certHook.certDescription}
        setCertDescription={certHook.setCertDescription}
      />

      {/* 7.3 Drawer Seret-Lepas Berkas (FileUpload) */}
      <AssetUploadDrawer
        sidebarUploadOpen={uploadHook.sidebarUploadOpen}
        setSidebarUploadOpen={uploadHook.setSidebarUploadOpen}
        handleDrag={uploadHook.handleDrag}
        dragActive={uploadHook.dragActive}
        handleDrop={uploadHook.handleDrop}
        handleFileChange={uploadHook.handleFileChange}
        setProjThumbnailUrl={projectHook.setProjThumbnailUrl}
        setCertImageUrl={certHook.setCertImageUrl}
        settings={settingsHook.settings}
        setSettings={settingsHook.setSettings}
        isUploading={uploadHook.isUploading}
        uploadError={uploadHook.uploadError}
        uploadedUrl={uploadHook.uploadedUrl}
        setUploadedUrl={uploadHook.setUploadedUrl}
      />
    </div>
  );
}
