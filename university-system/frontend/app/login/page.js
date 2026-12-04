"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../lib/api";
import { useUser } from "../../context/UserContext";

const DEMO = [
  ["Админ", "admin", "Admin123!"],
  ["Багш", "teacher1", "Teacher123!"],
  ["Оюутан", "student1", "Student123!"]
];

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useUser();
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api("/auth/login", { method: "POST", body: { username, password } });
      login(data);
      router.push("/");
    } catch (err) {
      setError(err.message || "Нэвтрэхэд алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">🎓</div>
        <h1>Тавтай морил</h1>
        <p className="muted" style={{ marginTop: 0 }}>Хичээлийн удирдлагын системд нэвтрэх</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Нэвтрэх нэр</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Жишээ: admin" autoComplete="username" />
          </div>
          <div className="field">
            <label>Нууц үг</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <button className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
            {loading ? "Түр хүлээнэ үү..." : "Нэвтрэх"}
          </button>
        </form>

        <p className="muted small" style={{ marginBottom: 4 }}>Туршилтын хэрэглэгч (дарж бөглөнө):</p>
        <div className="chips">
          {DEMO.map(([label, u, p]) => (
            <button key={u} type="button" className="chip" onClick={() => { setUsername(u); setPassword(p); }}>
              {label}
            </button>
          ))}
        </div>
        <p className="muted small">Бүртгэлгүй юу? <Link href="/register">Бүртгүүлэх</Link></p>
      </div>
    </div>
  );
}