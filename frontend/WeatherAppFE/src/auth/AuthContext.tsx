import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/authApi";
import type { AuthResponseDto, LoginRequestDto, RegisterRequestDto } from "../types/auth";
import { ApiError } from "../api/http";

type AuthState = {
  user: AuthResponseDto | null;
  isLoading: boolean;
  login: (dto: LoginRequestDto) => Promise<void>;
  register: (dto: RegisterRequestDto) => Promise<void>;
  logout: () => Promise<void>;
  clearSession: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function refreshMe() {
    try {
      const me = await authApi.me();
      setUser(me);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setUser(null);
      } else {
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void refreshMe();
  }, []);

  async function login(dto: LoginRequestDto) {
    const res = await authApi.login(dto);
    setUser(res);
  }

  async function register(dto: RegisterRequestDto) {
    const res = await authApi.register(dto);
    setUser(res);
  }

  async function logout() {
    await authApi.logout();
    setUser(null);
  }

  function clearSession() {
    setUser(null);
  }

  const value = useMemo<AuthState>(
    () => ({ user, isLoading, login, register, logout, clearSession, refreshMe }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
