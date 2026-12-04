"use client";
import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function TeacherDetails() {
  const [teachers, setTeachers] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/teachers").then(setTeachers).catch((e) => setError(e.message)); }, []);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!teachers) return <div className="loading"><span className="spinner" /> Багшийн мэдээлэл ачаалж байна...</div>;
  return (
    <section className="card">
      <h2>👨‍🏫 Багшийн дэлгэрэнгүй мэдээлэл</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Нэр</th><th>Овог</th><th>И-мэйл</th><th>Тэнхим</th></tr></thead>
          <tbody>
            {teachers.map((t) => <tr key={t.id}><td>{t.id}</td><td>{t.firstName}</td><td>{t.lastName}</td><td>{t.email}</td><td>{t.departmentId}</td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}