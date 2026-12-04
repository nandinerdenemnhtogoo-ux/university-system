"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { useRequireAuth } from "../context/UserContext";
import { ROLE_MN } from "../lib/labels";
import SearchBox from "./SearchBox";

function extractList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
}

export default function ResourceManager({
  path,
  icon,
  title,
  subtitle,
  fields,
  writeRoles = ["admin"],
  deleteRoles = ["admin"],
}) {
  const { user } = useRequireAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [keyword, setKeyword] = useState("");
  const [form, setForm] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api(path);
      setItems(extractList(res));
    } catch (e) {
      setItems([]);
      setError(e.message || "Мэдээлэл татахад алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  const safeItems = Array.isArray(items) ? items : [];

  const filtered = useMemo(() => {
    const q = (keyword || "").trim().toLowerCase();
    if (!q) return safeItems;
    return safeItems.filter((i) =>
      JSON.stringify(i).toLowerCase().includes(q)
    );
  }, [safeItems, keyword]);

  if (!user) {
    return (
      <div className="loading">
        <span className="spinner" /> Ачаалж байна...
      </div>
    );
  }

  const canWrite = writeRoles.includes(user.role);
  const canDelete = deleteRoles.includes(user.role);
  const empty = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const flash = (m) => {
    setNotice(m);
    setTimeout(() => setNotice(""), 2500);
  };

  async function save(e) {
    e.preventDefault();
    setError("");
    const body = {};
    fields.forEach((f) => {
      body[f.name] =
        f.type === "number" ? Number(form[f.name]) : form[f.name];
    });

    // Хэрэв оюутны хүсэлт дээр code хоосон байвал автоматаар код үүсгэнэ
    if (path.includes("students") && (!body.code || !String(body.code).trim())) {
      const maxId = safeItems.reduce(
        (max, item) => Math.max(max, Number(item.id) || 0),
        0
      );
      body.code = `STU-${String(maxId + 1).padStart(3, "0")}`;
    }

    try {
      if (form.id) await api(`${path}/${form.id}`, { method: "PUT", body });
      else await api(path, { method: "POST", body });
      setForm(null);
      await load();
      flash("Амжилттай хадгалагдлаа");
    } catch (err) {
      setError(err.message || "Хадгалахад алдаа гарлаа");
    }
  }

  async function remove(id) {
    if (!window.confirm("Энэ бичлэгийг устгах уу?")) return;
    setError("");
    try {
      await api(`${path}/${id}`, { method: "DELETE" });
      await load();
      flash("Устгагдлаа");
    } catch (e) {
      setError(e.message || "Устгахад алдаа гарлаа");
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>
            {icon} {title}
          </h1>
          <p className="page-sub">{subtitle}</p>
        </div>
        {canWrite && !form && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setForm({ ...empty })}
          >
            + Нэмэх
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-ok">{notice}</div>}
      {!canWrite && (
        <div className="alert alert-info">
          Таны эрх ({ROLE_MN[user.role] || user.role}) зөвхөн харах боломжтой.
        </div>
      )}

      {form && (
        <form className="card" onSubmit={save}>
          <h2>{form.id ? "Засах" : "Шинээр нэмэх"}</h2>
          <div className="form-grid">
            {fields.map((f) => (
              <div className="field" key={f.name}>
                <label>{f.label}</label>
                <input
                  type={f.type || "text"}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, [f.name]: e.target.value })
                  }
                />
              </div>
            ))}
          </div>
          <div className="actions">
            <button type="submit" className="btn btn-primary">
              Хадгалах
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setForm(null)}
            >
              Болих
            </button>
          </div>
        </form>
      )}

      <div className="card">
        <div className="toolbar">
          <SearchBox value={keyword} onChange={setKeyword} />
          <span className="muted small">Нийт: {filtered.length}</span>
        </div>
        {loading ? (
          <div className="loading">
            <span className="spinner" /> Мэдээлэл ачаалж байна...
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">Бичлэг олдсонгүй</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  {fields.map((f) => (
                    <th key={f.name}>{f.label}</th>
                  ))}
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((i, idx) => (
                  <tr key={i.id ?? i._id ?? idx}>
                    <td>{i.id ?? idx + 1}</td>
                    {fields.map((f) => (
                      <td key={f.name}>{String(i[f.name] ?? "")}</td>
                    ))}
                    <td style={{ whiteSpace: "nowrap", textAlign: "right" }}>
                      {canWrite && (
                        <button
                          type="button"
                          className="btn btn-soft btn-sm"
                          onClick={() => setForm({ ...i })}
                        >
                          Засах
                        </button>
                      )}{" "}
                      {canDelete && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => remove(i.id ?? i._id)}
                        >
                          Устгах
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
