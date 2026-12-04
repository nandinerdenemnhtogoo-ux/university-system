"use client";
import dynamic from "next/dynamic";
import { useState } from "react";

const Loading = () => <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;
const Report = dynamic(() => import("./Report"), { loading: Loading });
const Chart = dynamic(() => import("./Chart"), { loading: Loading });

export default function DynamicReportPanel() {
  const [showReport, setShowReport] = useState(false);
  const [showChart, setShowChart] = useState(false);
  return (
    <div>
      <section className="card">
        <h2>Динамик ачаалалт (next/dynamic)</h2>
        <p className="muted small">
          Chrome DevTools → Network → JS хэсгийг нээгээд товч дарахад шинэ chunk татагдаж байгааг ажиглана.
        </p>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setShowReport(true)}>Тайлан нээх</button>
          <button className="btn btn-soft" onClick={() => setShowChart(true)}>График нээх</button>
        </div>
      </section>
      {showReport && <Report />}
      {showChart && <Chart />}
    </div>
  );
}