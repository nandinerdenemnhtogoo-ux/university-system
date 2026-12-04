"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const MAIN = [
  ["/", "🏠", "Хяналтын самбар"],
  ["/courses", "📚", "Хичээлүүд"],
  ["/students", "🎓", "Оюутнууд"],
  ["/teachers", "👨‍🏫", "Багш нар"],
  ["/departments", "🏛️", "Тэнхимүүд"],
  ["/rooms", "🚪", "Өрөөнүүд"],
  ["/reports", "📊", "Тайлан"]
];
const LAB4 = [
  ["/courses-client", "💻", "CSR — клиент"],
  ["/courses-server", "🖥️", "SSR — сервер"],
  ["/about-courses", "📄", "SSG — статик"]
];
const LAB56 = [
  ["/perf-lab", "⚙️", "Render туршилт"],
  ["/cache-lab", "⏱️", "Кеш (no-store / revalidate)"],
  ["/image-lab", "🖼️", "img ба next/image"],
  ["/lazy-lab", "🧩", "Lazy Loading"],
  ["/perf-a", "🐢", "A хувилбар (оновчлолгүй)"],
  ["/perf-b", "🚀", "B хувилбар (оновчилсон)"],
  ["/measurements", "📏", "Хэмжилтийн хүснэгт"],
  ["/lab-notes", "📝", "Тайлбар, хариултууд"]
];
const LAB7 = [["/lab7", "🛡️", "Middleware, CORS тест"]];

export default function Sidebar() {
  const pathname = usePathname();
  const active = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const render = (items) =>
    items.map(([href, icon, label]) => (
      <Link key={href} href={href} className={active(href) ? "active" : ""}>
        <span>{icon}</span>{label}
      </Link>
    ));
  return (
    <aside className="sidebar">
      <div className="group">Үндсэн цэс</div>
      {render(MAIN)}
      <div className="group">Лаб 4: Rendering</div>
      {render(LAB4)}
      <div className="group">Лаб 5–6: Оновчлол</div>
      {render(LAB56)}
      <div className="group">Лаб 7: Middleware, Swagger</div>
      {render(LAB7)}
      <a href={`${API}/api-docs`} target="_blank" rel="noreferrer">
        <span>📘</span>Swagger UI ↗
      </a>
    </aside>
  );
}