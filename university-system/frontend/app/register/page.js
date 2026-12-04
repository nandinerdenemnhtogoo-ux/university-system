"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../lib/api";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      // role илгээхгүй — backend өөрөө "student" эрх оноодог
      await api("/auth/register", { method: "POST", body: { username, password } });
      setDone(true);
      setTimeout(() => router.push("/login"), 1200);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">📝</div>
        <h1>Бүртгүүлэх</h1>
        <p className="muted" style={{ marginTop: 0 }}>Шинэ хэрэглэгч автоматаар "Оюутан" эрхтэй болно.</p>
        <form onSubmit={submit}>
          <div className="field">
            <label>Нэвтрэх нэр</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Жишээ: student2" />
          </div>
          <div className="field">
            <label>Нууц үг (6+ тэмдэгт)</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          {done && <div className="alert alert-ok">Амжилттай бүртгэгдлээ. Нэвтрэх хуудас руу шилжиж байна...</div>}
          <button className="btn btn-primary" style={{ width: "100%" }}>Бүртгүүлэх</button>
        </form>
        <p className="muted small">Бүртгэлтэй юу? <Link href="/login">Нэвтрэх</Link></p>
      </div>
    </div>
  );
}