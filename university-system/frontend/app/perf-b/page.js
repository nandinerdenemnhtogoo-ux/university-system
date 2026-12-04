"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import CourseBanner from "../../components/CourseBanner";   // next/image
import ReportPanel from "../../components/ReportPanel";     // React.lazy
import MetricsPanel from "../../components/MetricsPanel";
import { api } from "../../lib/api";
import { makeMany } from "../../lib/demo";
import { stats } from "../../lib/renderStats";

const Item = React.memo(function Item({ c, onSelect }) {
  stats.items++;
  return (
    <li className="row-item">
      <span className="code-badge">{c.code}</span>
      <div className="grow">{c.name}</div>
      <button className="btn btn-ghost btn-sm" onClick={() => onSelect(c)}>Сонгох</button>
    </li>
  );
});

export default function PerfB() {
  const [courses, setCourses] = useState([]);
  const [count, setCount] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => { api("/public/courses").then(setCourses).catch(() => {}); }, []);

  const all = useMemo(() => makeMany(courses), [courses]);
  const list = useMemo(
    () => all.filter((c) => `${c.code} ${c.name}`.toLowerCase().includes(keyword.toLowerCase())),
    [all, keyword]
  );
  const handleSelect = useCallback((c) => setSelected(c), []);

  return (
    <>
      <CourseBanner title="🚀 B хувилбар: оновчилсон"
        subtitle="memo, useMemo, useCallback, React.lazy, next/image ашигласан." />

      <section className="card">
        <div className="toolbar">
          <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Counter: {count}</button>
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Хайх..." style={{ maxWidth: 240 }} />
        </div>
        {selected && <div className="alert alert-info">Сонгосон: {selected.name}</div>}
        <ul className="list" style={{ maxHeight: 300, overflow: "auto" }}>
          {list.map((c) => <Item key={c.id} c={c} onSelect={handleSelect} />)}
        </ul>
      </section>

      {/* Тайлан товч дармагц л ачаалагдана (анхны bundle-д орохгүй) */}
      <ReportPanel />
      <MetricsPanel title="B хувилбарын хэмжилт" />
    </>
  );
}