"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function StudentDetails() {
  const [students, setStudents] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/students").then(setStudents).catch((e) => setError(e.message)); }, []);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!students) return <div className="loading"><span className="spinner" /> Оюутны мэдээлэл ачаалж байна...</div>;
  return (
    <section className="card">
      <h2>🎓 Оюутны дэлгэрэнгүй мэдээлэл</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Нэр</th><th>Овог</th><th>И-мэйл</th></tr></thead>
          <tbody>
            {students.map((s) => <tr key={s.id}><td>{s.id}</td><td>{s.firstName}</td><td>{s.lastName}</td><td>{s.email}</td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}