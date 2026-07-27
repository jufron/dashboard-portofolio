/**
 * @file useAuth.ts
 * @description Custom hook untuk mengelola state autentikasi admin, login, logout, dan verifikasi sesi token JWT.
 */

import React, { useState, useCallback } from "react";
import { ApiService } from "../services/api";

export const useAuth = (onLoginSuccess: () => void) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  // Mengambil token dari localStorage
  const getAuthToken = useCallback(() => localStorage.getItem("admin_token"), []);

  // Memeriksa keberadaan token untuk mempertahankan sesi
  const checkSession = useCallback(async () => {
    const token = getAuthToken();
    if (token) {
      setIsAuthenticated(true);
      await onLoginSuccess();
    } else {
      setIsAuthenticated(false);
    }
  }, [getAuthToken, onLoginSuccess]);

  // Melakukan login admin
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsLoggingIn(true);

    try {
      const token = await ApiService.login(username.trim(), password.trim());
      localStorage.setItem("admin_token", token);
      setIsAuthenticated(true);
      setUsername("");
      setPassword("");
      await onLoginSuccess();
    } catch (err: any) {
      setAuthError(err.message || "Username atau password salah!");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Logout admin
  const handleLogout = useCallback(() => {
    localStorage.removeItem("admin_token");
    setIsAuthenticated(false);
  }, []);

  return {
    isAuthenticated,
    username,
    setUsername,
    password,
    setPassword,
    authError,
    isLoggingIn,
    handleLogin,
    handleLogout,
    checkSession,
    getAuthToken
  };
};
