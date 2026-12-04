"use client";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useRequireAuth } from "../../context/UserContext";

// CSR: хөтөч дээр useEffect-ээр өгөгдөл татна (Network табаас ажиглана)
export default function CoursesClientPage() {
  const { user } = useRequireAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    api("/courses")
      .then(setCourses)
      .catch((e) => setError(e.message || "Мэдээлэл авахад алдаа гарлаа"))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <>
      <div className="page-head">
        <div><h1>Хичээлийн жагсаалт — CSR</h1><p className="page-sub">Өгөгдлийг хөтөч дээр JavaScript ажиллах үед татна.</p></div>
        <span className="badge badge-info">CSR</span>
      </div>
      <section className="card">
        {loading && <div className="loading"><span className="spinner" /> Мэдээлэл ачаалж байна...</div>}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && (
          <ul className="list">
            {courses.map((c) => <li className="row-item" key={c.id}><span className="code-badge">{c.code}</span>{c.name}</li>)}
          </ul>
        )}
      </section>
    </>
  );
}