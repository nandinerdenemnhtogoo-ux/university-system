"use client";
import { useEffect, useState } from "react";

const KEY = "lab56-measurements";
const ROWS = [
  ["js", "Анхны JS татсан хэмжээ (KB)"],
  ["api", "API хүсэлтийн тоо"],
  ["load", "Хуудасны анхны ачааллын хугацаа (сек)"],
  ["render", "CourseItem render-ийн тоо"],
  ["report", "Тайлан нээхэд татсан JS хэмжээ (KB)"],
  ["lh", "Lighthouse Performance оноо"]
];

export default function Measurements() {
  const [data, setData] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { setData(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  }, [data, loaded]);

  const set = (row, col, v) => setData((d) => ({ ...d, [row]: { ...d[row], [col]: v } }));

  const diff = (row) => {
    const b = parseFloat(data[row]?.before);
    const a = parseFloat(data[row]?.after);
    if (Number.isNaN(b) || Number.isNaN(a)) return "—";
    const d = a - b;
    return `${d > 0 ? "+" : ""}${d.toFixed(1)}${b ? ` (${((d / b) * 100).toFixed(0)}%)` : ""}`;
  };

  async function copyMarkdown() {
    const lines = [
      "| Үзүүлэлт | Өмнө | Дараа | Өөрчлөлт | Тайлбар |",
      "|---|---|---|---|---|",
      ...ROWS.map(([k, label]) => `| ${label} | ${data[k]?.before ?? ""} | ${data[k]?.after ?? ""} | ${diff(k)} | ${data[k]?.note ?? ""} |`)
    ];
    try { await navigator.clipboard.writeText(lines.join("\n")); setMsg("Хуулагдлаа. Тайландаа paste хийнэ үү."); }
    catch { setMsg("Хуулж чадсангүй."); }
    setTimeout(() => setMsg(""), 2500);
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>📏 Хэмжилтийн хүснэгт</h1>
          <p className="page-sub">Өмнө = /perf-a, Дараа = /perf-b. Бодит хэмжсэн утгаа оруулна (автоматаар хадгалагдана).</p>
        </div>
        <span className="badge badge-info">Дасгал №8</span>
      </div>

      <div className="alert alert-info">
        Хэмжилтийг <b>production горимд</b> (<code>npm run build</code> → <code>npm run start</code>) ижил хөтөч, ижил сүлжээний нөхцөлд 2–3 удаа давтан хийнэ.
        Dev болон production-ийн утгыг хооронд нь харьцуулж болохгүй.
      </div>

      <section className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Үзүүлэлт</th><th>Өмнө (A)</th><th>Дараа (B)</th><th>Өөрчлөлт</th><th>Тайлбар</th></tr></thead>
            <tbody>
              {ROWS.map(([k, label]) => (
                <tr key={k}>
                  <td>{label}</td>
                  <td><input value={data[k]?.before ?? ""} onChange={(e) => set(k, "before", e.target.value)} style={{ width: 90 }} /></td>
                  <td><input value={data[k]?.after ?? ""} onChange={(e) => set(k, "after", e.target.value)} style={{ width: 90 }} /></td>
                  <td><b>{diff(k)}</b></td>
                  <td><input value={data[k]?.note ?? ""} onChange={(e) => set(k, "note", e.target.value)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="actions" style={{ marginTop: 14 }}>
          <button className="btn btn-primary" onClick={copyMarkdown}>Хүснэгт хуулах (Markdown)</button>
          <button className="btn btn-danger" onClick={() => { if (confirm("Бүх утгыг арилгах уу?")) setData({}); }}>Цэвэрлэх</button>
        </div>
        {msg && <div className="alert alert-ok" style={{ marginTop: 12 }}>{msg}</div>}
      </section>

      <section className="card">
        <h2>Шалгах хуудас</h2>
        <ul>
          <li>☐ Өмнөх Login болон JWT хамгаалалт ажиллаж байна</li>
          <li>☐ Course болон Student API өгөгдөл харуулж байна</li>
          <li>☐ useState ашигласан хайлт, Loading/Error төлөв ажиллаж байна (<b>/courses</b>)</li>
          <li>☐ useContext хэрэглэгчийн мэдээллийг олон компонентод түгээж байна (Header, Dashboard)</li>
          <li>☐ React.memo, useMemo, useCallback-ийн үр дүнг шалгасан (<b>/perf-lab</b>)</li>
          <li>☐ next/image болон caching-ийн туршилт хийсэн (<b>/image-lab</b>, <b>/cache-lab</b>)</li>
          <li>☐ Lazy Loading-ийн үед JS chunk татагдаж байгааг шалгасан (<b>/lazy-lab</b>)</li>
          <li>☐ Өмнөх ба дараах хэмжилтийн хүснэгтийг бодит утгаар бөглөсөн</li>
        </ul>
      </section>
    </>
  );
}