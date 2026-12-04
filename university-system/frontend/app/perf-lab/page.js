"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { stats, resetStats } from "../../lib/renderStats";

const BASE = Array.from({ length: 80 }, (_, i) => ({
  id: i + 1, code: `M.SW${300 + i}`, name: `Хичээл ${i + 1}`, credits: (i % 3) + 1
}));

function PlainItem({ course, onSelect }) {
  stats.items++;
  return (
    <li className="row-item">
      <span className="code-badge">{course.code}</span>
      <div className="grow">{course.name}</div>
      <button className="btn btn-ghost btn-sm" onClick={() => onSelect(course)}>Сонгох</button>
    </li>
  );
}
const MemoItem = React.memo(PlainItem);

const MODES = [
  ["plain", "1. memo-гүй", "Parent дахин render хийх бүрд бүх 80 мөр дахин render хийгдэнэ."],
  ["memo", "2. React.memo (useCallback-гүй)", "Parent бүрд шинэ функц үүсдэг тул props өөрчлөгдсөн гэж үзэж, memo ЮУ Ч СЭРГИЙЛЭХГҮЙ."],
  ["memo-cb", "3. React.memo + useCallback", "Функцийн reference тогтвортой тул props өөрчлөгдөхгүй, мөрүүд дахин render хийгдэхгүй."]
];

export default function PerfLab() {
  const [mode, setMode] = useState("plain");
  const [useMemoOn, setUseMemoOn] = useState(false);
  const [count, setCount] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);
  const itemsRef = useRef(null);
  const filterRef = useRef(null);

  const stableSelect = useCallback((c) => setSelected(c), []); 
  const inlineSelect = (c) => setSelected(c);                  

  const compute = () => {
    stats.filterRuns++;
    const k = keyword.toLowerCase();
    return BASE.filter((c) => c.name.toLowerCase().includes(k));
  };
 
  const memoized = useMemo(() => (useMemoOn ? compute() : null), [useMemoOn, keyword]);
  const list = useMemoOn ? memoized : compute();

  const Item = mode === "plain" ? PlainItem : MemoItem;
  const onSelect = mode === "memo-cb" ? stableSelect : inlineSelect;

  useEffect(() => {
    if (itemsRef.current) itemsRef.current.textContent = stats.items;
    if (filterRef.current) filterRef.current.textContent = stats.filterRuns;
  });

  function reset() {
    resetStats();
    if (itemsRef.current) itemsRef.current.textContent = 0;
    if (filterRef.current) filterRef.current.textContent = 0;
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>⚙️ Render туршилт</h1>
          <p className="page-sub">React.memo, useMemo, useCallback-ийн үр дүнг тоогоор харна. Горим сольсны дараа "Тоолуур тэглэх"-ийг дарж эхэлнэ.</p>
        </div>
        <span className="badge badge-info">Дасгал №5</span>
      </div>

      <section className="card">
        <h2>1. Горим сонгох</h2>
        {MODES.map(([key, label, desc]) => (
          <label key={key} style={{ display: "block", marginBottom: 10, cursor: "pointer" }}>
            <input type="radio" name="mode" checked={mode === key} onChange={() => setMode(key)}
              style={{ width: "auto", marginRight: 8 }} />
            <b>{label}</b>
            <div className="muted small" style={{ marginLeft: 24 }}>{desc}</div>
          </label>
        ))}
        <label style={{ cursor: "pointer" }}>
          <input type="checkbox" checked={useMemoOn} onChange={(e) => setUseMemoOn(e.target.checked)}
            style={{ width: "auto", marginRight: 8 }} />
          <b>useMemo</b> ашиглах (хайлтын тооцоолол)
        </label>
      </section>

      <section className="card">
        <h2>2. Үйлдэл хийх</h2>
        <div className="toolbar">
          <button className="btn btn-primary" onClick={() => setCount((c) => c + 1)}>Counter: {count}</button>
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Хайлт... (жишээ: 7)" style={{ maxWidth: 240 }} />
          <button className="btn btn-ghost" onClick={reset}>Тоолуур тэглэх</button>
        </div>
        <div className="stats" style={{ gridTemplateColumns: "1fr 1fr", marginBottom: 0 }}>
          <div className="stat"><div><div className="stat-num" ref={itemsRef}>0</div><div className="muted small">Мөрийн render-ийн нийт тоо</div></div></div>
          <div className="stat"><div><div className="stat-num" ref={filterRef}>0</div><div className="muted small">Шүүлтүүрийн тооцооллын тоо</div></div></div>
        </div>
        <p className="muted small" style={{ marginBottom: 0 }}>
          Туршилт: Counter-ийг 5 дар. Горим бүрт "Мөрийн render"-ийн тоо хэрхэн өөрчлөгдөхийг тэмдэглэ. useMemo-г асааж, Counter дарахад "Шүүлтүүрийн тооцоолол" өсөхгүй байгааг ажигла.
        </p>
      </section>

      <section className="card">
        <h2>Хичээлүүд ({list.length})</h2>
        {selected && <div className="alert alert-info">Сонгосон: {selected.code} — {selected.name}</div>}
        <ul className="list" style={{ maxHeight: 360, overflow: "auto" }}>
          {list.map((c) => <Item key={c.id} course={c} onSelect={onSelect} />)}
        </ul>
      </section>
    </>
  );
}