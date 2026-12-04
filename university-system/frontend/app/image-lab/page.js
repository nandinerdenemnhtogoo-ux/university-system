import Image from "next/image";

export default function ImageLab() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>🖼️ img ба next/image</h1>
          <p className="page-sub">Chrome DevTools → Network → Img хэсэгт хоёр зургийн хэмжээ, формат, хүсэлтийг харьцуул.</p>
        </div>
        <span className="badge badge-info">Дасгал №6</span>
      </div>

      <section className="card">
        <h2>1. Энгийн {"<img>"}</h2>
        <p className="muted small">Анхны том файлыг (1600×600 jpg) яг тэр чигээр нь татна.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/course.jpg" alt="Энгийн img" width={1600} height={600}
          style={{ width: "100%", height: "auto", borderRadius: 12 }} />
      </section>

      <section className="card">
        <h2>2. next/image</h2>
        <p className="muted small">
          Дэлгэцийн хэмжээнд тохируулж жижигрүүлнэ, боломжтой бол WebP/AVIF формат руу хөрвүүлнэ,
          дэлгэцнээс гадуурх зургийг lazy-load хийнэ.
        </p>
        <Image src="/images/course.jpg" alt="next/image" width={1600} height={600}
          sizes="(max-width: 800px) 100vw, 800px"
          style={{ width: "100%", height: "auto", borderRadius: 12 }} />
      </section>

      <section className="card">
        <h2>Тэмдэглэх зүйл (Network табаас)</h2>
        <table>
          <thead><tr><th>Үзүүлэлт</th><th>{"<img>"}</th><th>next/image</th></tr></thead>
          <tbody>
            <tr><td>URL</td><td><code>/images/course.jpg</code></td><td><code>/_next/image?url=...&amp;w=...&amp;q=75</code></td></tr>
            <tr><td>Хэмжээ (KB)</td><td>…</td><td>…</td></tr>
            <tr><td>Формат (Type)</td><td>jpeg</td><td>webp эсвэл avif</td></tr>
          </tbody>
        </table>
        <p className="muted small">Хүснэгтийн "…" хэсгийг бодит хэмжилтээрээ бөглө.</p>
      </section>
    </>
  );
}