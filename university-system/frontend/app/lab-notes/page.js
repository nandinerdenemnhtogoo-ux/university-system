export default function LabNotes() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>📝 Тайлбар, хариултууд</h1>
          <p className="page-sub">Лаб 5–6-ийн "тайлбарла" гэсэн даалгавруудын товч хариулт. Өөрийн туршилтын үр дүнгээр нэмж баяжуул.</p>
        </div>
        <span className="badge badge-info">Server Component</span>
      </div>npm run start

      <section className="card">
        <h2>Даалгавар №8. Яагаад бүх хуудсанд "use client" бичих шаардлагагүй вэ?</h2>
        <ul>
          <li>App Router-д компонент анхдагчаар <b>Server Component</b>. Тэдний JavaScript хөтөч рүү илгээгдэхгүй тул bundle бага, хуудас хурдан ачаална.</li>
          <li>Серверийн хувьсагч (<code>API_URL</code>), нууц мэдээлэл серверт үлдэнэ.</li>
          <li><code>useState</code>, <code>useEffect</code>, <code>onClick</code> шаардсан интерактив хэсэгт л "use client" хэрэгтэй.</li>
          <li>Client Component-ийн импортолсон бүх хүүхэд client bundle-д орно. Тиймээс "use client"-ийг мод руу аль болох доор (жижиг навч компонентод) тавина.</li>
          <li>Server Component дотор Client Component ашиглаж болно (<b>/courses-server</b> дахь CourseSearch). Эсрэгээр нь Client Component дотор Server Component <i>import</i> хийж болохгүй, зөвхөн <code>children</code>-оор дамжуулна.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Даалгавар №23. React.memo, useMemo, useCallback тус бүр ямар асуудал шийддэг вэ?</h2>
        <table>
          <thead><tr><th>Хэрэгсэл</th><th>Асуудал</th><th>Шийдэл</th><th>Анхаарах</th></tr></thead>
          <tbody>
            <tr><td><code>React.memo</code></td><td>Parent дахин render хийхэд props өөрчлөгдөөгүй хүүхэд ч дахин render болно</td><td>Props-ийг shallow харьцуулж, өөрчлөгдөөгүй бол render-ийг алгасна</td><td>Шинэ object/функц prop дамжуулбал үр дүнгүй (/perf-lab-ийн 2-р горим)</td></tr>
            <tr><td><code>useMemo</code></td><td>Render бүрд ачаалалтай тооцоолол (шүүлт, эрэмбэлэлт) давтагдана</td><td>Dependency өөрчлөгдөөгүй бол өмнөх үр дүнг дахин ашиглана</td><td>Жижиг жагсаалтад хэрэггүй, хэмжигдэхүйц ач холбогдолтой үед хэрэглэнэ</td></tr>
            <tr><td><code>useCallback</code></td><td>Render бүрд функц шинэ reference-тэй болж, memo-той хүүхдийг дахин render хийлгэнэ</td><td>Функцийн reference-г тогтвортой байлгана</td><td>Memo-гүй хүүхэдтэй бол ямар ч ашиггүй</td></tr>
          </tbody>
        </table>
        <p className="muted small">Нотолгоо: /perf-lab дээр 3 горимын "Мөрийн render-ийн тоо"-г тэмдэглэ.</p>
      </section>

      <section className="card">
        <h2>Даалгавар №25, №28. no-store ба revalidate ямар өгөгдөлд тохирох вэ?</h2>
        <ul>
          <li><b><code>cache: "no-store"</code></b>: хүсэлт болгонд шинэ өгөгдөл авна. Байнга өөрчлөгддөг, хэрэглэгчээс хамаарах өгөгдөлд тохирно. Жишээ нь нэвтэрсэн хэрэглэгчийн хичээлийн жагсаалт, CRUD хийсний дараах жагсаалт.</li>
          <li><b><code>next: {"{ revalidate: 60 }"}</code></b>: нэг удаа аваад 60 секунд кешээс өгнө, дараа нь дахин баталгаажуулна. Нийтийн, өөрчлөлт бага өгөгдөлд тохирно. Жишээ нь тэнхимийн жагсаалт, хичээлийн танилцуулга. Backend-ийн ачаалал буурч, хуудас хурдасна. Гэхдээ өгөгдөл 60 секундийн хүртэл хоцорч болно.</li>
          <li>Сонголтын шалгуур: "Хоцорсон өгөгдөл харуулбал хэрэглэгчид хор учрах уу?" Тийм бол no-store, үгүй бол revalidate.</li>
          <li>Хувийн мэдээллийг нийтэд кешлэж болохгүй. Кеш хэрэглэгчдийн хооронд хуваалцагдана.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Даалгавар №27. {"<img>"} ба next/image</h2>
        <ul>
          <li><code>next/image</code> нь дэлгэцийн хэмжээнд тохирсон жижиг хувилбар үүсгэнэ, WebP/AVIF формат руу хөрвүүлнэ.</li>
          <li>Дэлгэцнээс гадуурх зургийг хойш тавьж ачаална (lazy). Зургийн <code>width</code>/<code>height</code>-ээр орон зайг урьдчилан нөөцөлж, хуудас "үсрэхээс" (layout shift) сэргийлнэ.</li>
          <li>Нэн тэргүүнд харагдах баннерт <code>priority</code> өгч хурдан ачаална.</li>
        </ul>
      </section>

      <section className="card">
        <h2>React.lazy ба next/dynamic: аль нь хэзээ тохирох вэ?</h2>
        <table>
          <thead><tr><th></th><th>React.lazy + Suspense</th><th>next/dynamic</th></tr></thead>
          <tbody>
            <tr><td>Хаана</td><td>Ямар ч React апп</td><td>Next.js-д зориулсан</td></tr>
            <tr><td>Fallback</td><td><code>{"<Suspense fallback>"}</code> заавал бичнэ</td><td><code>loading</code> option-оор шууд өгнө</td></tr>
            <tr><td>SSR</td><td>Хязгаарлагдмал</td><td><code>ssr: false</code> сонголттой (browser API ашигладаг компонентод)</td></tr>
            <tr><td>Тохирох үе</td><td>Ерөнхий React код, Next-гүй төсөл</td><td>Next.js төслийн ихэнх тохиолдол</td></tr>
          </tbody>
        </table>
        <p className="muted small">Хоёр аргыг нэг компонентод давхар хэрэглэхгүй (лабын шаардлага).</p>
      </section>

      <section className="card">
        <h2>Даалгавар №18. Товч нуух нь Authorization-ийг орлохгүй гэдгийг батлах</h2>
        <ol>
          <li>Student-ээр нэвтэрч /courses хуудсанд "Устгах" товч харагдахгүй байгааг screenshot хий.</li>
          <li>Postman дээр Student-ийн token-оор <code>DELETE /courses/1</code> явуул.</li>
          <li>Backend <b>403 Permission denied</b> буцаана. Хамгаалалт UI-д биш, backend-ийн <code>authorizeRoles</code> middleware-д байдаг гэдгийг нотлоно.</li>
        </ol>
      </section>

      <section className="card">
        <h2>Тэмдэглэл: SSR хуудсанд яагаад нийтийн endpoint ашигласан бэ?</h2>
        <p>
          Server Component нь хөтчийн localStorage-д хадгалсан JWT-г уншиж чадахгүй. Тиймээс нэвтрэлт шаардсан API-г
          сервер талаас дуудахдаа cookie эсвэл серверт найдвартай дамжуулсан token хэрэгтэй. Энэ лабын хүрээнд нийтэд нээлттэй
          <code> /public/*</code> endpoint ашигласан. Бодит системд token-г HttpOnly cookie-д хадгалж, Server Component дотор
          уншиж болно.
        </p>
      </section>
    </>
  );
}