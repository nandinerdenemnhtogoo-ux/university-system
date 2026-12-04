"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/api";
import { useRequireAuth } from "../context/UserContext";
import { ROLE_MN } from "../lib/labels";
import CourseBanner from "../components/CourseBanner";
import CourseActions from "../components/CourseActions";
import ReportPanel from "../components/ReportPanel";

const STATS = [
  ["courses", "📚", "Хичээл"],
  ["students", "🎓", "Оюутан"],
  ["teachers", "👨‍🏫", "Багш"],
  ["departments", "🏛️", "Тэнхим"]
];
const QUICK = [
  ["/courses", "📚", "Хичээлүүд"],
  ["/students", "🎓", "Оюутнууд"],
  ["/teachers", "👨‍🏫", "Багш нар"],
  ["/rooms", "🚪", "Өрөөнүүд"]
];

export default function Dashboard() {
  const { user, ready } = useRequireAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user) return;
    api("/public/stats").then(setStats).catch(() => setStats({}));
  }, [user]);

  if (!ready || !user) return <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;

  return (
    <div>
      <CourseBanner
        title={`Сайн байна уу, ${user.username}!`}
        subtitle={`Таны эрх: ${ROLE_MN[user.role] || user.role}. Их сургуулийн хичээлийн удирдлагын системд тавтай морил.`}
      />

      <div className="stats">
        {STATS.map(([key, icon, label]) => (
          <div className="stat" key={key}>
            <div className="stat-icon">{icon}</div>
            <div>
              <div className="stat-num">{stats ? stats[key] ?? "–" : "…"}</div>
              <div className="muted small">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="quick">
        {QUICK.map(([href, icon, label]) => (
          <Link key={href} href={href}><span>{icon}</span>{label}</Link>
        ))}
      </div>

      <section className="card">
        <h2>🔐 Таны эрхийн боломжууд</h2>
        <CourseActions />
      </section>

      <ReportPanel />
    </div>
  );
}