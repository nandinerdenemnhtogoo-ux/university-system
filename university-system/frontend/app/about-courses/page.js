// SSG: build хийх үед бэлтгэгдэнэ
export const dynamic = "force-static";

export default function AboutCoursesPage() {
  return (
    <>
      <div className="page-head">
        <div><h1>Хичээлийн мэдээлэл</h1><p className="page-sub">Нийтэд нээлттэй, тогтмол мэдээлэл</p></div>
        <span className="badge badge-info">SSG</span>
      </div>
      <section className="card">
        <p>Энэ хуудас нь нийтэд нээлттэй, тогтмол мэдээлэл харуулна. Нэвтрэлт шаардахгүй.</p>
        <p className="muted small">Build хийгдсэн цаг: {new Date().toISOString()} (production дээр refresh хийхэд өөрчлөгдөхгүй)</p>
      </section>
    </>
  );
}