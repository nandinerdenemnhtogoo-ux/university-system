"use client";
import ResourceManager from "../../components/ResourceManager";

export default function DepartmentsPage() {
  return (
    <ResourceManager path="/departments" icon="🏛️" title="Тэнхимүүд" subtitle="Сургуулийн тэнхимүүд"
      fields={[
        { name: "code", label: "Код" },
        { name: "name", label: "Нэр" }
      ]}
      writeRoles={["admin"]} deleteRoles={["admin"]} />
  );
}