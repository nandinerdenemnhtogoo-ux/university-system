import CourseSearch from "../../components/CourseSearch";
import CourseSelector from "../../components/CourseSelector";
import Welcome from "../../components/Welcome";

// SSR: хүсэлт болгонд сервер дээр өгөгдөл татна (нийтийн endpoint)
export const dynamic = "force-dynamic";

export default async function CoursesServerPage() {
  const response = await fetch(`${process.env.API_URL}/public/courses`, { cache: "no-store" });
  if (!response.ok) throw new Error("Хичээлийн мэдээлэл авахад алдаа гарлаа");
  const courses = await response.json();

  return (
    <>
      <div className="page-head">
        <div><h1>Хичээлийн жагсаалт — SSR</h1><p className="page-sub">Server Component дээр өгөгдлийг сервер татна. Интерактив хэсэг нь Client Component.</p></div>
        <span className="badge badge-info">SSR</span>
      </div>
      <section className="card">
        <h2>🖥️ Server Component-ийн жагсаалт</h2>
        <ul className="list">
          {courses.map((c) => <li className="row-item" key={c.id}><span className="code-badge">{c.code}</span>{c.name}</li>)}
        </ul>
        <p className="muted small">Хуудас серверт үүссэн цаг: {new Date().toLocaleTimeString()}</p>
      </section>
      <CourseSearch courses={courses} />
      <CourseSelector courses={courses} />
      <Welcome />
    </>
  );
}