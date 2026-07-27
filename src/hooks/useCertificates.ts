/**
 * @file useCertificates.ts
 * @description Custom hook untuk mengelola state sertifikasi, formulir pembuatan, pengeditan, serta penghapusan sertifikat profesional.
 */

import React, { useState, useCallback } from "react";
import { Certificate } from "../types";
import { ApiService } from "../services/api";

export const useCertificates = (loadAllData: () => Promise<void>) => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  // State Form Modal Sertifikat
  const [certFormOpen, setCertFormOpen] = useState<boolean>(false);
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [certTitle, setCertTitle] = useState<string>("");
  const [certIssuer, setCertIssuer] = useState<string>("");
  const [certIssueDate, setCertIssueDate] = useState<string>("");
  const [certCredentialUrl, setCertCredentialUrl] = useState<string>("");
  const [certImageUrl, setCertImageUrl] = useState<string>("");
  const [certDescription, setCertDescription] = useState<string>("");

  // Membuka form modal sertifikat (baru atau edit)
  const openCertForm = useCallback((cert: Certificate | null = null) => {
    if (cert) {
      setEditingCert(cert);
      setCertTitle(cert.title);
      setCertIssuer(cert.issuer);
      setCertIssueDate(cert.issue_date);
      setCertCredentialUrl(cert.credential_url || "");
      setCertImageUrl(cert.image_url || "");
      setCertDescription(cert.description || "");
    } else {
      setEditingCert(null);
      setCertTitle("");
      setCertIssuer("");
      setCertIssueDate(new Date().toISOString().split("T")[0]);
      setCertCredentialUrl("");
      setCertImageUrl("");
      setCertDescription("");
    }
    setCertFormOpen(true);
  }, []);

  // Menyimpan data sertifikat (Create / Update)
  const handleCertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: certTitle,
      issuer: certIssuer,
      issue_date: certIssueDate,
      credential_url: certCredentialUrl,
      image_url: certImageUrl || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
      description: certDescription
    };

    try {
      if (editingCert) {
        await ApiService.updateCertificate(editingCert.id, payload);
      } else {
        await ApiService.createCertificate(payload);
      }
      setCertFormOpen(false);
      await loadAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan sertifikat.");
    }
  };

  // Menolak/menghapus sertifikat dari database
  const handleDeleteCert = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus sertifikat ini secara permanen dari database?")) return;

    try {
      await ApiService.deleteCertificate(id);
      await loadAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus sertifikat.");
    }
  };

  return {
    certificates,
    setCertificates,
    certFormOpen,
    setCertFormOpen,
    editingCert,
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
    certDescription,
    setCertDescription,
    openCertForm,
    handleCertSubmit,
    handleDeleteCert
  };
};
