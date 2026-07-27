/**
 * @file api.ts
 * @description Layanan API klien untuk berkomunikasi dengan server backend Express (port 3000).
 * Semua fungsi di sini menangani interaksi jaringan, penyematan admin token, dan parsing response JSON.
 */

import { Project, Certificate, PortfolioSettings, SystemStatus } from "../types";

// Helper internal untuk membaca JWT Token admin yang tersimpan di localStorage
const getAuthToken = (): string | null => localStorage.getItem("admin_token");

/**
 * Membuat header permintaan standar dengan Authorization Bearer jika token tersedia.
 */
const getHeaders = (contentType = "application/json"): HeadersInit => {
  const token = getAuthToken();
  const headers: Record<string, string> = {};
  
  if (contentType) {
    headers["Content-Type"] = contentType;
  }
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  
  return headers;
};

export const ApiService = {
  /**
   * Mengambil status kelayakan koneksi engine database (Supabase vs Local SQLite fallback)
   */
  async getSystemStatus(): Promise<SystemStatus> {
    const res = await fetch("/api/status");
    if (!res.ok) {
      throw new Error("Gagal mengambil status sistem koneksi.");
    }
    return res.json();
  },

  /**
   * Mengambil daftar proyek portofolio
   */
  async getProjects(): Promise<Project[]> {
    const res = await fetch("/api/projects");
    if (!res.ok) {
      throw new Error("Gagal mengambil data proyek.");
    }
    return res.json();
  },

  /**
   * Mengambil daftar sertifikat profesional
   */
  async getCertificates(): Promise<Certificate[]> {
    const res = await fetch("/api/certificates");
    if (!res.ok) {
      throw new Error("Gagal mengambil data sertifikat.");
    }
    return res.json();
  },

  /**
   * Mengambil pengaturan biografi & akun sosial global
   */
  async getSettings(): Promise<PortfolioSettings> {
    const res = await fetch("/api/settings");
    if (!res.ok) {
      throw new Error("Gagal mengambil pengaturan profil.");
    }
    return res.json();
  },

  /**
   * Mengambil berkas skrip SQL mentah dari backend untuk inisialisasi Supabase
   */
  async getSupabaseSql(): Promise<string> {
    const res = await fetch("/api/supabase-sql");
    if (!res.ok) {
      throw new Error("Gagal mengunduh berkas skrip SQL.");
    }
    return res.text();
  },

  /**
   * Melakukan verifikasi login kredensial ke route backend
   */
  async login(username: string, password: string): Promise<string> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Username / password kombinasi salah.");
    }

    const data = await res.json();
    return data.token;
  },

  /**
   * Mengunggah berkas gambar/dokumen fisik ke server backend
   * @param file Berkas biner dari input file / drag & drop
   */
  async uploadFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);

    const headers = getHeaders(""); // Kosongkan content-type agar browser mengisinya sebagai multipart/form-data otomatis
    const res = await fetch("/api/upload", {
      method: "POST",
      headers,
      body: formData,
    });

    if (!res.ok) {
      let errorMessage = "Gagal mengunggah berkas.";
      try {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          errorMessage = err.error || errorMessage;
        } else {
          const text = await res.text();
          // Extract title or main error text from HTML if possible
          const match = text.match(/<title>(.*?)<\/title>/i) || text.match(/<pre>(.*?)<\/pre>/i);
          errorMessage = match ? `Error: ${match[1]}` : `Server error (${res.status}): ${text.substring(0, 100)}`;
        }
      } catch (e) {
        errorMessage = `Koneksi atau server error (${res.status})`;
      }
      throw new Error(errorMessage);
    }

    let data;
    try {
      data = await res.json();
    } catch (e) {
      throw new Error("Respons server tidak valid (bukan JSON).");
    }
    return data.url;
  },

  /**
   * Menambahkan proyek portofolio baru ke database
   */
  async createProject(payload: Omit<Project, "id" | "created_at">): Promise<Project> {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Otorisasi ditolak atau gagal menyimpan proyek baru.");
    }

    return res.json();
  },

  /**
   * Memperbarui proyek portofolio yang sudah ada
   */
  async updateProject(id: string, payload: Omit<Project, "id" | "created_at">): Promise<Project> {
    const res = await fetch(`/api/projects/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Gagal memperbarui data proyek.");
    }

    return res.json();
  },

  /**
   * Menghapus proyek dari database
   */
  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`/api/projects/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    if (!res.ok) {
      throw new Error("Gagal menghapus proyek dari database.");
    }
  },

  /**
   * Menambahkan sertifikat kompetensi baru
   */
  async createCertificate(payload: Omit<Certificate, "id" | "created_at">): Promise<Certificate> {
    const res = await fetch("/api/certificates", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Gagal menambah sertifikat baru.");
    }

    return res.json();
  },

  /**
   * Memperbarui sertifikat yang sudah ada
   */
  async updateCertificate(id: string, payload: Omit<Certificate, "id" | "created_at">): Promise<Certificate> {
    const res = await fetch(`/api/certificates/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Gagal memperbarui data sertifikat.");
    }

    return res.json();
  },

  /**
   * Menghapus sertifikat dari database
   */
  async deleteCertificate(id: string): Promise<void> {
    const res = await fetch(`/api/certificates/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    if (!res.ok) {
      throw new Error("Gagal menghapus sertifikat.");
    }
  },

  /**
   * Memperbarui pengaturan biografi & kontak
   */
  async updateSettings(payload: PortfolioSettings): Promise<PortfolioSettings> {
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Gagal menyimpan biografi dasar.");
    }

    return res.json();
  }
};
