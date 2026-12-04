"use client";
import CourseManager from "../../components/CourseManager";
import { useRequireAuth } from "../../context/UserContext";

export default function CoursesPage() {
  const { user } = useRequireAuth();
  if (!user) return <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;
  return <CourseManager />;
}