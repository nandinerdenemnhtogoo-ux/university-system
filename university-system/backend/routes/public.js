const express = require("express");
const { readJson } = require("../data/db");
const r = express.Router();

r.get("/courses", (req, res) =>
  res.json(readJson("courses").map(({ id, code, name, credits }) => ({ id, code, name, credits }))));
r.get("/departments", (req, res) => res.json(readJson("departments")));
r.get("/stats", (req, res) => res.json({
  courses: readJson("courses").length, students: readJson("students").length,
  teachers: readJson("teachers").length, departments: readJson("departments").length
}));

r.get("/time", (req, res) => res.json({
  now: new Date().toISOString(),
  id: Math.random().toString(36).slice(2, 8)
}));

module.exports = r;