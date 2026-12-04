"use client";
import { useUser } from "../context/UserContext";

// Зөвхөн интерфейсийн харуулалт. Жинхэнэ хамгаалалт нь backend-ийн authorizeRoles.
export default function CourseActions() {
  const { user } = useUser();
  const r = user?.role;
  const staff = r === "admin" || r === "teacher";
  const items = [
    ["Оюутан, хичээлийн жагсаалт харах", !!r],
    ["Хичээл нэмэх, засах", staff],
    ["Оюутан бүртгэх, засах", staff],
    ["Хичээл, оюутан устгах", r === "admin"],
    ["Тэнхим, багш, өрөө нэмэх", r === "admin"]
  ];
  return (
    <div className="perms">
      {items.map(([text, ok]) => (
        <div key={text} className={`perm ${ok ? "yes" : "no"}`}>{ok ? "✔" : "✖"} {text}</div>
      ))}
    </div>
  );
}