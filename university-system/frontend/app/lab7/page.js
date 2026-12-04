"use client";
import { useState } from "react";
import { useRequireAuth } from "../../context/UserContext";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const CREDS = {
  admin: ["admin", "Admin123!"],
  teacher: ["teacher1", "Teacher123!"],
  student: ["student1", "Student123!"]
};
const GOOD = { code: "LAB7-TEST", name: "Lab 7 туршилтын хичээл", credits: 2 };

async function call(path, { method = "GET", token, body, rawBody } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: rawBody !== undefined ? rawBody : body !== undefined ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch {}
  return { status: res.status, data };
}
async function login(role) {
  const [username, password] = CREDS[role];
  const r = await call("/api/auth/login", { method: "POST", body: { username, password } });
  if (!r.data?.token) throw new Error(`${role}-аар нэвтэрч чадсангүй`);
  return r.data.token;
}

// [нэр, хүлээгдэх статус, ажиллуулах функц(токенууд, хадгалах объект)]
const TESTS = [
  ["Token-гүй GET /api/courses", 401, (t) => call("/api/courses")],
  ["Хүчингүй token", 401, (t) => call("/api/courses", { token: "abc.def.ghi" })],
  ["Student → жагсаалт харах", 200, (t) => call("/api/courses", { token: t.student })],
  ["Student → Course устгах (Admin-only)", 403, (t) => call("/api/courses/999", { method: "DELETE", token: t.student })],
  ["Student → Course нэмэх", 403, (t) => call("/api/courses", { method: "POST", token: t.student, body: GOOD })],
  ["Teacher → Course устгах", 403, (t) => call("/api/courses/999", { method: "DELETE", token: t.teacher })],
  ["Admin → буруу body (validation)", 400, (t) => call("/api/courses", { method: "POST", token: t.admin, body: { code: "", name: "", credits: -2 } })],
  ["Admin → хагархай JSON", 400, (t) => call("/api/courses", { method: "POST", token: t.admin, rawBody: "{bad" })],
  ["Teacher → зөв өгөгдлөөр Course нэмэх", 201, async (t, s) => { const r = await call("/api/courses", { method: "POST", token: t.teacher, body: GOOD }); s.id = r.data?.id; return r; }],
  ["Admin → нэмсэн Course-ийг устгах (цэвэрлэгээ)", 204, (t, s) => call(`/api/courses/${s.id}`, { method: "DELETE", token: t.admin })],
  ["Байхгүй endpoint", 404, () => call("/api/nothing-here")],
  ["Error handler: /api/demo-error", 500, () => call("/api/demo-error")]
];

export default function Lab7() {
  const { user } = useRequireAuth();
  const [rows, setRows] = useState([]);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setRunning(true); setError(""); setRows([]);
    try {
      const tokens = { admin: await login("admin"), teacher: await login("teacher"), student: await login("student") };
      const shared = {};
      const out = [];
      for (const [name, expected, fn] of TESTS) {
        const r = await fn(tokens, shared);
        out.push({ name, expected, got: r.status, msg: r.data?.message || (r.data?.errors || []).join("; ") || "" });
        setRows([...out]);
      }
    } catch (e) {
      setError(`${e.message}. Backend (${BASE}) ажиллаж байгаа эсэх, .env дэх CORS_ORIGINS=http://localhost:3001 эсэхийг шалгана уу.`);
    } finally { setRunning(false); }
  }

  if (!user) return <div className="loading"><span className="spinner" /> Ачаалж байна...</div>;
  const passed = rows.filter((r) => r.expected === r.got).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>🛡️ Middleware, CORS тест</h1>
          <p className="page-sub">Лаб 7: хөтөч (localhost:3001) backend (localhost:3000) руу хүсэлт илгээж, хүлээгдэх status code-той тулгана.</p>
        </div>
        <span className="badge badge-info">Лаб 7</span>
      </div>

      <section className="card">
        <h2>Автомат тест</h2>
        <p className="muted small">
          Хүсэлт ажиллаж байгаа нь өөрөө <b>CORS зөв тохирсоныг</b> нотолно. Тест admin, teacher, student гурвын token ашиглана.
          Туршилтын Course нэмж, дараа нь устгана.
        </p>
        <div className="actions">
          <button className="btn btn-primary" onClick={run} disabled={running}>{running ? "Ажиллаж байна..." : "Тест ажиллуулах"}</button>
          <a className="btn btn-ghost" href={`${BASE}/api-docs`} target="_blank" rel="noreferrer">Swagger UI нээх ↗</a>
        </div>
        {error && <div className="alert alert-error" style={{ marginTop: 14 }}>{error}</div>}
      </section>

      {rows.length > 0 && (
        <section className="card">
          <h2>Үр дүн: {passed} / {TESTS.length}</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Туршилт</th><th>Хүлээгдэх</th><th>Бодит</th><th></th><th>Мессеж</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td><td>{r.expected}</td><td><b>{r.got}</b></td>
                    <td>{r.expected === r.got ? <span className="ok">✔</span> : <span className="error" style={{ color: "var(--danger)" }}>✖</span>}</td>
                    <td className="muted small">{r.msg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="card">
        <h2>Middleware-ийн дараалал</h2>
        <pre style={{ background: "#f8fafc", padding: 16, borderRadius: 10, overflow: "auto", fontSize: 13 }}>{`Client Request
  → CORS            (origin шалгана, preflight OPTIONS-д хариулна)
  → express.json()  (body-г задална)
  → logger          (method, URL, status, хугацааг бүртгэнэ)
  → authenticateToken   (JWT шалгана → 401)
  → authorizeRoles      (role шалгана → 403)
  → validateCourse      (оролт шалгана → 400)
  → controller          (200 / 201 / 204 / 404)
  → notFound            (route олдохгүй → 404)
  → errorHandler        (алдаа → 4xx / 500)`}</pre>
      </section>
    </>
  );
}