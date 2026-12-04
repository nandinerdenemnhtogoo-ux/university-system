"use client";
import { useState } from "react";

export default function CourseSelector({ courses }) {
  const [selected, setSelected] = useState(null);
  return (
    <section className="card">
      <h2>👆 Хичээл сонгох</h2>
      <div className="actions">
        {courses.map((c) => (
          <button key={c.id} className={selected?.id === c.id ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"}
            onClick={() => setSelected(c)}>{c.name}</button>
        ))}
      </div>
      {selected && (
        <div className="detail-grid" style={{ marginTop: 14 }}>
          <div><small>Нэр</small>{selected.name}</div>
          <div><small>ID</small>{selected.id}</div>
        </div>
      )}
    </section>
  );
}