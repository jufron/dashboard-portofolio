/**
 * @file useUpload.ts
 * @description Custom hook untuk mengelola state berkas unggahan, drag & drop, status loading, dan kesalahan pengunggahan.
 */

import React, { useState, useCallback } from "react";
import { ApiService } from "../services/api";

export const useUpload = (onUploadSuccess: () => Promise<void>) => {
  const [sidebarUploadOpen, setSidebarUploadOpen] = useState<boolean>(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Mengunggah file biner tunggal ke server
  const triggerUpload = useCallback(async (file: File, targetSetter?: (url: string) => void) => {
    setIsUploading(true);
    setUploadError(null);
    setUploadedUrl(null);

    try {
      const url = await ApiService.uploadFile(file);
      setUploadedUrl(url);
      
      if (targetSetter) {
        targetSetter(url);
      }
      await onUploadSuccess();
    } catch (err: any) {
      setUploadError(err.message || "Gagal mengunggah berkas.");
    } finally {
      setIsUploading(false);
    }
  }, [onUploadSuccess]);

  // Handler event drag enter/over/leave
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  // Handler drop berkas biner
  const handleDrop = useCallback((e: React.DragEvent, targetSetter?: (url: string) => void) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      triggerUpload(e.dataTransfer.files[0], targetSetter);
    }
  }, [triggerUpload]);

  // Handler untuk input file manual
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, targetSetter?: (url: string) => void) => {
    if (e.target.files && e.target.files[0]) {
      triggerUpload(e.target.files[0], targetSetter);
    }
  }, [triggerUpload]);

  return {
    sidebarUploadOpen,
    setSidebarUploadOpen,
    uploadedUrl,
    setUploadedUrl,
    isUploading,
    uploadError,
    dragActive,
    handleDrag,
    handleDrop,
    handleFileChange,
    triggerUpload
  };
};
