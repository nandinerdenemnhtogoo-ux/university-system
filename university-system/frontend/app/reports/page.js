"use client";
import { useRequireAuth } from "../../context/UserContext";
import DynamicReportPanel from "../../components/DynamicReportPanel";

export default function ReportsPage() {
  const { user } = useRequireAuth();
  if (!user) return <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;
  return (
    <>
      <div className="page-head">
        <div><h1>📊 Тайлан</h1><p className="page-sub">Ховор ашиглагддаг том компонентыг шаардлагатай үед ачаална</p></div>
      </div>
      <DynamicReportPanel />
    </>
  );
}