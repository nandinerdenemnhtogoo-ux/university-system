
const express = require("express");
const { readJson, writeJson, nextId } = require("../data/db");
const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");
const { validateCourse, validateCoursePatch } = require("../middlewares/validateCourse");
const { httpError } = require("../utils/httpError");

const router = express.Router();
const FIELDS = ["code", "name", "credits", "departmentId", "teacherId", "roomId"];
const REFS = { departmentId: "departments", teacherId: "teachers", roomId: "rooms" };
const has = (s, q) => String(s || "").toLowerCase().includes(String(q).toLowerCase());

const pick = (body) => {
  const o = {};
  FIELDS.forEach((f) => {
    if (body[f] !== undefined) o[f] = typeof body[f] === "string" ? body[f].trim() : body[f];
  });
  return o;
};
const checkRefs = (data) => {
  for (const [field, file] of Object.entries(REFS)) {
    if (data[field] != null && !readJson(file).some((x) => x.id === data[field])) {
      throw httpError(400, `${field} does not exist`);
    }
  }
};

function listCourses(req, res) {
  const { search, credits, code, departmentId, page, limit } = req.query;
  let items = readJson("courses");
  if (search) items = items.filter((c) => has(c.name, search) || has(c.code, search));
  if (credits) items = items.filter((c) => c.credits === Number(credits));
  if (code) items = items.filter((c) => c.code.toLowerCase() === String(code).toLowerCase());
  if (departmentId) items = items.filter((c) => c.departmentId === Number(departmentId));

  res.set("X-Total-Count", String(items.length));
  if (page || limit) {
    const p = Math.max(1, parseInt(page, 10) || 1);
    const l = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    res.set("X-Page", String(p));
    res.set("X-Limit", String(l));
    items = items.slice((p - 1) * l, p * l);
  }
  res.json(items);
}

function getCourse(req, res) {
  const course = readJson("courses").find((c) => c.id === Number(req.params.id));
  if (!course) throw httpError(404, "Course not found");
  res.json(course);
}

function createCourse(req, res) {
  const data = pick(req.body);
  checkRefs(data);
  const courses = readJson("courses");
  const course = { id: nextId(courses), ...data };
  courses.push(course);
  writeJson("courses", courses);
  res.status(201).json(course);
}

function replaceCourse(req, res) {
  const courses = readJson("courses");
  const idx = courses.findIndex((c) => c.id === Number(req.params.id));
  if (idx === -1) throw httpError(404, "Course not found");
  const data = pick(req.body);
  checkRefs(data);
  courses[idx] = { id: courses[idx].id, ...data };
  writeJson("courses", courses);
  res.json(courses[idx]);
}

function patchCourse(req, res) {
  const courses = readJson("courses");
  const idx = courses.findIndex((c) => c.id === Number(req.params.id));
  if (idx === -1) throw httpError(404, "Course not found");
  const data = pick(req.body);
  checkRefs(data);
  courses[idx] = { ...courses[idx], ...data };
  writeJson("courses", courses);
  res.json(courses[idx]);
}

function deleteCourse(req, res) {
  const courses = readJson("courses");
  const id = Number(req.params.id);
  if (!courses.some((c) => c.id === id)) throw httpError(404, "Course not found");
  writeJson("courses", courses.filter((c) => c.id !== id));
  res.status(204).send();
}

const staff = authorizeRoles("admin", "teacher");

router.get("/", authenticateToken, listCourses);
router.get("/:id", authenticateToken, getCourse);
router.post("/", authenticateToken, staff, validateCourse, createCourse);
router.put("/:id", authenticateToken, staff, validateCourse, replaceCourse);
router.patch("/:id", authenticateToken, staff, validateCoursePatch, patchCourse);
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteCourse);

module.exports = router;