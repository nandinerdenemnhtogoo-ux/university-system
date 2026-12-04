"use client";
import { useState } from "react";

export default function CourseSearch({ courses }) {
  const [keyword, setKeyword] = useState("");
  const filteredCourses = courses.filter((c) =>
    (c.name || "").toLowerCase().includes(keyword.toLowerCase())
  );
  return (
    <section className="card">
      <h2>🔍 Хичээл хайх (Client Component)</h2>
      <div className="toolbar">
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Хичээлийн нэр..." />
        <button className="btn btn-ghost btn-sm" onClick={() => setKeyword("")}>Цэвэрлэх</button>
      </div>
      <ul className="list">
        {filteredCourses.map((c) => (
          <li className="row-item" key={c.id}><span className="code-badge">{c.code}</span>{c.name}</li>
        ))}
      </ul>
    </section>
  );
}