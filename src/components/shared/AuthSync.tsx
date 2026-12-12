"use client";

import { useEffect } from "react";
import { getMe } from "@/api/auth/getMe";
import { useAuthStore } from "@/stores/auth.store";

export default function AuthSync() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  useEffect(() => {
    getMe().then(setAuth).catch(clearAuth);
  }, [setAuth, clearAuth]);

  return null;
}