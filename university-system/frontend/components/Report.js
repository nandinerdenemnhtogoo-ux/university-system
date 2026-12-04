"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Report() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/public/stats").then(setS).catch((e) => setErr(e.message)); }, []);

  if (err) return <div className="alert alert-error">{err}</div>;
  if (!s) return <div className="loading"><span className="spinner" /> Статистик авч байна...</div>;
  return (
    <section className="card">
      <h2>📋 Сургалтын статистик</h2>
      <div className="stats" style={{ marginBottom: 0 }}>
        <div className="stat"><div><div className="stat-num">{s.courses}</div><div className="muted small">Нийт хичээл</div></div></div>
        <div className="stat"><div><div className="stat-num">{s.students}</div><div className="muted small">Нийт оюутан</div></div></div>
        <div className="stat"><div><div className="stat-num">{s.teachers}</div><div className="muted small">Нийт багш</div></div></div>
        <div className="stat"><div><div className="stat-num">{s.departments}</div><div className="muted small">Нийт тэнхим</div></div></div>
      </div>
    </section>
  );
}