"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Хуудас дахин ачаалахад хадгалсан хэрэглэгчийг сэргээнэ
  useEffect(() => {
    try {
      const u = localStorage.getItem("user");
      if (u && localStorage.getItem("token")) setUser(JSON.parse(u));
    } catch {}
    setReady(true);
  }, []);

  const login = useCallback((data) => {
    localStorage.setItem("token", data.token); // Lab: эхний хувилбар. Бодит системд HttpOnly cookie.
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, setUser, ready, login, logout }), [user, ready, login, logout]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside UserProvider");
  return ctx;
}

// Нэвтрээгүй бол /login руу шилжүүлнэ (UI хамгаалалт; жинхэнэ хамгаалалт backend дээр)
export function useRequireAuth() {
  const ctx = useUser();
  const router = useRouter();
  useEffect(() => {
    if (ctx.ready && !ctx.user) router.replace("/login");
  }, [ctx.ready, ctx.user, router]);
  return ctx;
}
