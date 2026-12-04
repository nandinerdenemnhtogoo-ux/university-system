import { translateMessage } from "./labels";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export function getToken() {
  if (typeof window === "undefined") return null;
  try { return localStorage.getItem("token"); } catch { return null; }
}

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    const err = new Error("Сервертэй холбогдож чадсангүй. Backend (3000 порт) ажиллаж байгаа эсэх, CORS_ORIGINS зөв эсэхийг шалгана уу.");
    err.status = 0;
    throw err;
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = Array.isArray(data.errors) ? data.errors.join("; ") : "";
    const err = new Error(detail || translateMessage(data.message));
    err.status = res.status;
    throw err;
  }
  return data;
}