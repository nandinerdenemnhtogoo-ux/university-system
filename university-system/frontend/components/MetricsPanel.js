"use client";
import { useState } from "react";
import { stats, resetStats } from "../lib/renderStats";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const kb = (n) => (n / 1024).toFixed(1);
const size = (e) => e.transferSize || e.encodedBodySize || 0;

export default function MetricsPanel({ title = "Гүйцэтгэлийн хэмжилт" }) {
  const [m, setM] = useState(null);

  function measure() {
    const res = performance.getEntriesByType("resource");
    const js = res.filter((e) => /\.js(\?|$)/.test(e.name));
    const api = res.filter((e) => e.name.startsWith(API));
    const img = res.filter((e) => /\/_next\/image|\.(jpg|jpeg|png|webp|avif)(\?|$)/.test(e.name));
    const nav = performance.getEntriesByType("navigation")[0];
    setM({
      jsCount: js.length,
      jsKb: kb(js.reduce((s, e) => s + size(e), 0)),
      apiCount: api.length,
      imgKb: kb(img.reduce((s, e) => s + size(e), 0)),
      load: nav && nav.loadEventEnd ? (nav.loadEventEnd / 1000).toFixed(2) : "—",
      renders: stats.items,
      files: js
        .map((e) => [e.name.split("/").pop().split("?")[0], size(e)])
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
    });
  }

  return (
    <section className="card">
      <h2>📏 {title}</h2>
      <p className="muted small">
        Хуудсыг <b>F5-аар шууд ачаалаад</b> "Хэмжих" дар. Нэг хэмжилтэд тухайн хуудас руу орсноос хойш татагдсан бүх файл багтана.
        Утга 0 гарвал DevTools → Network дээр "Disable cache" асааж дахин ачаал.
      </p>
      <div className="actions" style={{ marginBottom: 14 }}>
        <button className="btn btn-primary" onClick={measure}>Хэмжих</button>
        <button className="btn btn-ghost" onClick={() => { resetStats(); setM(null); }}>Render тоо тэглэх</button>
      </div>

      {m && (
        <>
          <div className="stats" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className="stat"><div><div className="stat-num">{m.jsKb}</div><div className="muted small">JS (KB), {m.jsCount} файл</div></div></div>
            <div className="stat"><div><div className="stat-num">{m.apiCount}</div><div className="muted small">API хүсэлтийн тоо</div></div></div>
            <div className="stat"><div><div className="stat-num">{m.load}</div><div className="muted small">Ачааллын хугацаа (сек)</div></div></div>
            <div className="stat"><div><div className="stat-num">{m.renders}</div><div className="muted small">Мөрийн render-ийн тоо</div></div></div>
            <div className="stat"><div><div className="stat-num">{m.imgKb}</div><div className="muted small">Зураг (KB)</div></div></div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>JS файл (хамгийн том 12)</th><th>KB</th></tr></thead>
              <tbody>{m.files.map(([n, s], i) => <tr key={i}><td>{n}</td><td>{kb(s)}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}