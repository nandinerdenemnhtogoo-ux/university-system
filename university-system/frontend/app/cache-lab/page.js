const API = process.env.API_URL;

async function timed(path, options) {
  const t0 = Date.now();
  const res = await fetch(`${API}${path}`, options);
  if (!res.ok) throw new Error("Хүсэлт амжилтгүй");
  const data = await res.json();
  return { data, ms: Date.now() - t0 };
}

export default async function CacheLab() {
  let fresh, cached, departments, error = "";
  try {
    fresh = await timed("/public/time", { cache: "no-store" });               
    cached = await timed("/public/time", { next: { revalidate: 60 } });     
    departments = await timed("/public/departments", { next: { revalidate: 60 } });
  } catch {
    error = "Backend-ээс мэдээлэл авч чадсангүй. Backend (3000 порт) ажиллаж байгаа эсэхийг шалгана уу.";
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>⏱️ Кеш: no-store ба revalidate</h1>
          <p className="page-sub">Хуудсыг дахин дахин refresh хийж хоёр картын утга хэрхэн өөрчлөгдөхийг ажигла.</p>
        </div>
        <span className="badge badge-info">Дасгал №6</span>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {fresh && cached && (
        <div className="quick" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <section className="card">
            <h2>🔄 cache: "no-store"</h2>
            <p className="muted small">Хүсэлт болгонд backend-ээс шинээр авна.</p>
            <p>Backend-ийн цаг: <b>{fresh.data.now.slice(11, 19)}</b></p>
            <p>ID: <b>{fresh.data.id}</b></p>
            <p className="muted small">Хугацаа: {fresh.ms} мс</p>
            <p className="ok small">Refresh бүрд өөрчлөгдөнө ✔</p>
          </section>
          <section className="card">
            <h2>📦 revalidate: 60</h2>
            <p className="muted small">Нэг удаа аваад 60 секунд кешээс өгнө.</p>
            <p>Backend-ийн цаг: <b>{cached.data.now.slice(11, 19)}</b></p>
            <p>ID: <b>{cached.data.id}</b></p>
            <p className="muted small">Хугацаа: {cached.ms} мс</p>
            <p className="ok small">60 сек дотор ӨӨРЧЛӨГДӨХГҮЙ ✔</p>
          </section>
        </div>
      )}

      {departments && (
        <section className="card">
          <h2>🏛️ Тэнхимүүд (өөрчлөлт багатай мэдээлэл → revalidate: 60)</h2>
          <ul className="list">
            {departments.data.map((d) => (
              <li className="row-item" key={d.id}><span className="code-badge">{d.code}</span>{d.name}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <h2>Яаж шалгах вэ?</h2>
        <ol>
          <li><code>npm run build</code> болон <code>npm run start</code> (production горимд кеш бүрэн ажиллана).</li>
          <li>Энэ хуудсыг 3–4 удаа refresh хий. Зүүн картын ID бүрд өөрчлөгдөнө, баруун картын ID өөрчлөгдөхгүй.</li>
          <li>60 секунд хүлээгээд дахин refresh хий. Баруун карт шинэчлэгдэнэ.</li>
          <li>Дүгнэлтээ <b>/lab-notes</b> хуудсанд тулгаж тайландаа бич.</li>
        </ol>
      </section>
    </>
  );
}