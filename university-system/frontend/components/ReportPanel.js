"use client";
import { lazy, Suspense, useState } from "react";

const Report = lazy(() => import("./Report")); // React.lazy + Suspense

export default function ReportPanel() {
  const [show, setShow] = useState(false);
  return (
    <section className="card">
      <h2>📋 Тайлан (React.lazy)</h2>
      <p className="muted small">Товчийг дармагц Report компонентын JS chunk шинээр татагдана.</p>
      {!show && <button className="btn btn-primary" onClick={() => setShow(true)}>Тайлан харах</button>}
      {show && (
        <Suspense fallback={<div className="loading"><span className="spinner" /> Тайлан ачаалж байна...</div>}>
          <Report />
        </Suspense>
      )}
    </section>
  );
}