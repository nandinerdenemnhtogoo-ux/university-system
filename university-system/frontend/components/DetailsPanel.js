"use client";
import dynamic from "next/dynamic";
import { useState } from "react";

const Loading = () => <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;
const StudentDetails = dynamic(() => import("./StudentDetails"), { loading: Loading });
const TeacherDetails = dynamic(() => import("./TeacherDetails"), { loading: Loading });

export default function DetailsPanel() {
  const [showS, setShowS] = useState(false);
  const [showT, setShowT] = useState(false);
  return (
    <div>
      <section className="card">
        <h2>next/dynamic: StudentDetails, TeacherDetails</h2>
        <p className="muted small">Товч дармагц тухайн компонентын JS chunk шинээр татагдана.</p>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setShowS(true)}>Оюутны мэдээлэл</button>
          <button className="btn btn-soft" onClick={() => setShowT(true)}>Багшийн мэдээлэл</button>
        </div>
      </section>
      {showS && <StudentDetails />}
      {showT && <TeacherDetails />}
    </div>
  );
}