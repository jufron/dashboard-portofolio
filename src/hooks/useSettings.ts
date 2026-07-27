/**
 * @file useSettings.ts
 * @description Custom hook untuk mengelola state pengaturan biografi, akun sosial, serta penyerahan ke database.
 */

import React, { useState, useCallback } from "react";
import { PortfolioSettings } from "../types";
import { ApiService } from "../services/api";

export const useSettings = (loadAllData: () => Promise<void>) => {
  const [settings, setSettings] = useState<PortfolioSettings | null>(null);

  // Menyimpan pengaturan profil dan jejaring sosial
  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    try {
      await ApiService.updateSettings(settings);
      alert("Pengaturan profil kontak dan link jejaring sosial berhasil disimpan!");
      await loadAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan pengaturan.");
    }
  };

  return {
    settings,
    setSettings,
    handleSettingsSubmit
  };
};
