"use client";
import { useEffect, useState } from "react";
import Report from "../../components/Report";       // ШУУД import (lazy биш)
import MetricsPanel from "../../components/MetricsPanel";
import { api } from "../../lib/api";
import { makeMany } from "../../lib/demo";
import { stats } from "../../lib/renderStats";

// memo-гүй: parent render бүрд дахин render хийгдэнэ
function Item({ c, onSelect }) {
  stats.items++;
  return (
    <li className="row-item">
      <span className="code-badge">{c.code}</span>
      <div className="grow">{c.name}</div>
      <button className="btn btn-ghost btn-sm" onClick={() => onSelect(c)}>Сонгох</button>
    </li>
  );
}

export default function PerfA() {
  const [courses, setCourses] = useState([]);
  const [count, setCount] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => { api("/public/courses").then(setCourses).catch(() => {}); }, []);

  // useMemo-гүй: render бүрд дахин тооцоолно
  const all = makeMany(courses);
  const list = all.filter((c) => `${c.code} ${c.name}`.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>🐢 A хувилбар: оновчлолгүй</h1>
          <p className="page-sub">memo, useMemo, useCallback, lazy, next/image ашиглаагүй.</p>
        </div>
        <span className="badge badge-teacher">A</span>
      </div>

      {/* Энгийн img */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/course.jpg" alt="баннер" width={1600} height={600}
        style={{ width: "100%", height: "auto", borderRadius: 14, marginBottom: 20 }} />

      <section className="card">
        <div className="toolbar">
          <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Counter: {count}</button>
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Хайх..." style={{ maxWidth: 240 }} />
        </div>
        {selected && <div className="alert alert-info">Сонгосон: {selected.name}</div>}
        <ul className="list" style={{ maxHeight: 300, overflow: "auto" }}>
          {list.map((c) => <Item key={c.id} c={c} onSelect={(x) => setSelected(x)} />)}
        </ul>
      </section>

      {/* Тайланг шууд импортолсон тул хуудас ачаалах үед даруй татагдана */}
      <Report />
      <MetricsPanel title="A хувилбарын хэмжилт" />
    </>
  );
}