"use client";
import ResourceManager from "../../components/ResourceManager";

export default function StudentsPage() {
  return (
    <ResourceManager path="/students" icon="🎓" title="Оюутнууд" subtitle="Бүртгэлтэй оюутнуудын жагсаалт"
      fields={[
        { name: "firstName", label: "Нэр" },
        { name: "lastName", label: "Овог" },
        { name: "email", label: "И-мэйл" }
      ]}
      writeRoles={["admin", "teacher"]} deleteRoles={["admin"]} />
  );
}