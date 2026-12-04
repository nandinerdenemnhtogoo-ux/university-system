"use client";
import ResourceManager from "../../components/ResourceManager";

export default function RoomsPage() {
  return (
    <ResourceManager path="/rooms" icon="🚪" title="Өрөөнүүд" subtitle="Хичээл орох өрөө, танхимууд"
      fields={[
        { name: "code", label: "Өрөөний код" },
        { name: "building", label: "Барилга" },
        { name: "capacity", label: "Багтаамж", type: "number" }
      ]}
      writeRoles={["admin"]} deleteRoles={["admin"]} />
  );
}