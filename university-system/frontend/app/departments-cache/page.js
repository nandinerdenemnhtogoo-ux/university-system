// revalidate: кешлэгдсэн өгөгдлийг 60 секундын дараа дахин баталгаажуулна
export const revalidate = 60;

export default async function DepartmentsCachePage() {
  let departments = [];
  let error = "";
  try {
    const res = await fetch(`${process.env.API_URL}/public/departments`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error();
    departments = await res.json();
  } catch {
    error = "Backend-ээс мэдээлэл авч чадсангүй. Backend ажиллаж байгаа эсэхийг шалгана уу.";
  }
  return (
    <>
      <div className="page-head">
        <div><h1>Тэнхим — кеш (revalidate: 60)</h1><p className="page-sub">Өөрчлөлт багатай нийтийн мэдээлэлд тохиромжтой.</p></div>
        <span className="badge badge-info">ISR</span>
      </div>
      <section className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <ul className="list">
          {departments.map((d) => <li className="row-item" key={d.id}><span className="code-badge">{d.code}</span>{d.name}</li>)}
        </ul>
        <p className="muted small">Үүссэн цаг: {new Date().toLocaleTimeString()} — production дээр 60 секундийн дотор refresh хийхэд цаг өөрчлөгдөхгүй.</p>
      </section>
    </>
  );
}