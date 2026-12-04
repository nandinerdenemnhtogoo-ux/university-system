"use client";
import ResourceManager from "../../components/ResourceManager";

export default function TeachersPage() {
  return (
    <ResourceManager path="/teachers" icon="👨‍🏫" title="Багш нар" subtitle="Тэнхимд харьяалагдах багш нар"
      fields={[
        { name: "firstName", label: "Нэр" },
        { name: "lastName", label: "Овог" },
        { name: "email", label: "И-мэйл" },
        { name: "departmentId", label: "Тэнхимийн ID", type: "number" }
      ]}
      writeRoles={["admin"]} deleteRoles={["admin"]} />
  );
}