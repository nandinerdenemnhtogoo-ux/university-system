"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";

const ROWS = [["courses", "Хичээл"], ["students", "Оюутан"], ["teachers", "Багш"], ["departments", "Тэнхим"]];

export default function Chart() {
  const [s, setS] = useState(null);
  useEffect(() => { api("/public/stats").then(setS).catch(() => setS({})); }, []);
  if (!s) return <div className="loading"><span className="spinner" /> График зурж байна...</div>;
  const max = Math.max(1, ...ROWS.map(([k]) => s[k] || 0));
  return (
    <section className="card">
      <h2>📊 Статистикийн график</h2>
      {ROWS.map(([k, label]) => (
        <div className="bar-row" key={k}>
          <span className="bar-label">{label}</span>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${((s[k] || 0) / max) * 100}%` }} /></div>
          <b>{s[k] ?? 0}</b>
        </div>
      ))}
    </section>
  );
}