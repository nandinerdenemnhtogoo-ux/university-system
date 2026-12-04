"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { useUser } from "../context/UserContext";
import CourseList from "./CourseList";
import SearchBox from "./SearchBox";

const EMPTY = {
  code: "",
  name: "",
  credits: 3,
  departmentId: "",
  teacherId: "",
  roomId: "",
};

function toPositiveIntOrNull(value) {
  if (value === "" || value === null || value === undefined) return null;
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

function toArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
}

export default function CourseManager() {
  const { user } = useUser();
  const [courses, setCourses] = useState([]);
  const [lookups, setLookups] = useState({
    departments: [],
    teachers: [],
    rooms: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(null);

  const role = user?.role;
  const canEdit = role === "admin" || role === "teacher";
  const canDelete = role === "admin";

  const flash = (m) => {
    setNotice(m);
    setTimeout(() => setNotice(""), 2500);
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [c, d, t, r] = await Promise.all([
        api("/courses"),
        api("/departments"),
        api("/teachers"),
        api("/rooms"),
      ]);
      setCourses(toArray(c));
      setLookups({
        departments: toArray(d),
        teachers: toArray(t),
        rooms: toArray(r),
      });
    } catch (e) {
      setError(e.message || "Мэдээлэл авахад алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const safeCourses = Array.isArray(courses) ? courses : [];

  const filtered = useMemo(
    () =>
      safeCourses.filter((c) =>
        `${c.code ?? ""} ${c.name ?? ""}`
          .toLowerCase()
          .includes(keyword.toLowerCase())
      ),
    [safeCourses, keyword]
  );

  const handleSelect = useCallback((c) => setSelected(c), []);

  const handleEdit = useCallback((c) => {
    setForm({
      ...EMPTY,
      ...c,
      departmentId: c.departmentId != null ? String(c.departmentId) : "",
      teacherId: c.teacherId != null ? String(c.teacherId) : "",
      roomId: c.roomId != null ? String(c.roomId) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleDelete = useCallback(
    async (id) => {
      if (!confirm("Энэ хичээлийг устгах уу?")) return;
      try {
        await api(`/courses/${id}`, { method: "DELETE" });
        setSelected((prev) => (prev?.id === id ? null : prev));
        await load();
        flash("Хичээл устгагдлаа");
      } catch (e) {
        setError(e.message);
      }
    },
    [load]
  );

  async function save(e) {
    e.preventDefault();
    setError("");
    const body = {
      code: String(form.code ?? "").trim(),
      name: String(form.name ?? "").trim(),
      credits: Number(form.credits),
      departmentId: toPositiveIntOrNull(form.departmentId),
      teacherId: toPositiveIntOrNull(form.teacherId),
      roomId: toPositiveIntOrNull(form.roomId),
    };
    try {
      if (form.id) await api(`/courses/${form.id}`, { method: "PUT", body });
      else await api("/courses", { method: "POST", body });
      setForm(null);
      await load();
      flash("Амжилттай хадгалагдлаа");
    } catch (err) {
      setError(err.message);
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const nameOf = (list, id, fn) => {
    const x = (Array.isArray(list) ? list : []).find(
      (i) => Number(i.id) === Number(id)
    );
    return x ? fn(x) : "—";
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>📚 Хичээлүүд</h1>
          <p className="page-sub">
            Хичээлийн жагсаалт, хайлт, дэлгэрэнгүй мэдээлэл
          </p>
        </div>
        {canEdit && !form && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setForm({ ...EMPTY })}
          >
            + Хичээл нэмэх
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-ok">{notice}</div>}
      {!canEdit && role && (
        <div className="alert alert-info">
          Таны эрх (Оюутан) зөвхөн харах боломжтой.
        </div>
      )}

      {form && (
        <form className="card" onSubmit={save}>
          <h2>{form.id ? "Хичээл засах" : "Шинэ хичээл нэмэх"}</h2>
          <div className="form-grid">
            <div className="field">
              <label>Хичээлийн код</label>
              <input
                value={form.code}
                onChange={set("code")}
                placeholder="M.SW322"
              />
            </div>
            <div className="field">
              <label>Хичээлийн нэр</label>
              <input value={form.name} onChange={set("name")} />
            </div>
            <div className="field">
              <label>Кредит</label>
              <input
                type="number"
                min="0"
                value={form.credits}
                onChange={set("credits")}
              />
            </div>
            <div className="field">
              <label>Тэнхим</label>
              <select value={form.departmentId} onChange={set("departmentId")}>
                <option value="">— Сонгох —</option>
                {lookups.departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Багш</label>
              <select value={form.teacherId} onChange={set("teacherId")}>
                <option value="">— Сонгох —</option>
                {lookups.teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.firstName} {t.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Өрөө</label>
              <select value={form.roomId} onChange={set("roomId")}>
                <option value="">— Сонгох —</option>
                {lookups.rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.code}
                  </option>
                ))}
              </select>
            </div>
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
          <SearchBox
            value={keyword}
            onChange={setKeyword}
            placeholder="Хичээлийн нэр эсвэл код..."
          />
          <span className="muted small">Нийт: {filtered.length}</span>
        </div>
        {loading ? (
          <div className="loading">
            <span className="spinner" /> Мэдээлэл ачаалж байна...
          </div>
        ) : (
          <CourseList
            courses={filtered}
            onSelect={handleSelect}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEdit={canEdit}
            canDelete={canDelete}
          />
        )}
      </div>

      {selected && (
        <div className="card">
          <h2>{selected.name}</h2>
          <div className="detail-grid">
            <div>
              <small>ID</small>
              {selected.id}
            </div>
            <div>
              <small>Код</small>
              {selected.code}
            </div>
            <div>
              <small>Кредит</small>
              {selected.credits}
            </div>
            <div>
              <small>Тэнхим</small>
              {nameOf(lookups.departments, selected.departmentId, (d) => d.name)}
            </div>
            <div>
              <small>Багш</small>
              {nameOf(
                lookups.teachers,
                selected.teacherId,
                (t) => `${t.firstName} ${t.lastName}`
              )}
            </div>
            <div>
              <small>Өрөө</small>
              {nameOf(
                lookups.rooms,
                selected.roomId,
                (r) => `${r.code} (${r.building}-р байр, ${r.capacity} суудал)`
              )}
            </div>
          </div>
          <div className="actions" style={{ marginTop: 14 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setSelected(null)}
            >
              Хаах
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
