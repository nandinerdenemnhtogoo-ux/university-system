// Нэг CRUD router factory: Student, Department, Teacher, Room-д ашиглана.
const express = require("express");
const { readJson, writeJson, nextId } = require("../data/db");
const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");
const { httpError } = require("../utils/httpError");

module.exports = function crud(cfg) {
  const {
    file, label, fields, required = [], numbers = [], refs = {},
    filters = {}, writeRoles = ["admin"], deleteRoles = ["admin"]
  } = cfg;
  const r = express.Router();
  r.use(authenticateToken); // бүх endpoint нэвтрэлт шаардана

  const clean = (b = {}) => {
    const o = {};
    for (const f of fields) {
      if (b[f] === undefined) continue;
      const v = b[f];
      if (numbers.includes(f)) o[f] = v === null || v === "" ? null : Number(v);
      else o[f] = typeof v === "string" ? v.trim() : v;
    }
    return o;
  };
  const validate = (o, partial) => {
    for (const f of required) {
      if (partial && o[f] === undefined) continue;
      if (o[f] === undefined || o[f] === null || o[f] === "") return `${f} is required`;
    }
    for (const f of numbers) {
      if (o[f] !== undefined && o[f] !== null && (Number.isNaN(o[f]) || o[f] < 0)) return `${f} must be a valid number`;
    }
    for (const [f, target] of Object.entries(refs)) {
      if (o[f] != null && !readJson(target).some((x) => x.id === o[f])) return `${f} does not exist`;
    }
    return null;
  };

  r.get("/", (req, res) => {
    let items = readJson(file);
    for (const [q, fn] of Object.entries(filters)) {
      if (req.query[q] !== undefined && req.query[q] !== "") items = items.filter((i) => fn(i, req.query[q]));
    }
    res.json(items);
  });

  r.get("/:id", (req, res) => {
    const item = readJson(file).find((i) => i.id === Number(req.params.id));
    if (!item) throw httpError(404, `${label} not found`);
    res.json(item);
  });

  r.post("/", authorizeRoles(...writeRoles), (req, res) => {
    const data = clean(req.body);
    const err = validate(data, false);
    if (err) throw httpError(400, err);
    const items = readJson(file);
    const item = { id: nextId(items), ...data };
    items.push(item);
    writeJson(file, items);
    res.status(201).json(item);
  });

  r.put("/:id", authorizeRoles(...writeRoles), (req, res) => {
    const items = readJson(file);
    const idx = items.findIndex((i) => i.id === Number(req.params.id));
    if (idx === -1) throw httpError(404, `${label} not found`);
    const data = clean(req.body);
    const err = validate(data, false);
    if (err) throw httpError(400, err);
    items[idx] = { id: items[idx].id, ...data };
    writeJson(file, items);
    res.json(items[idx]);
  });

  r.patch("/:id", authorizeRoles(...writeRoles), (req, res) => {
    const items = readJson(file);
    const idx = items.findIndex((i) => i.id === Number(req.params.id));
    if (idx === -1) throw httpError(404, `${label} not found`);
    const data = clean(req.body);
    const err = validate(data, true);
    if (err) throw httpError(400, err);
    items[idx] = { ...items[idx], ...data };
    writeJson(file, items);
    res.json(items[idx]);
  });

  r.delete("/:id", authorizeRoles(...deleteRoles), (req, res) => {
    const items = readJson(file);
    const id = Number(req.params.id);
    if (!items.some((i) => i.id === id)) throw httpError(404, `${label} not found`);
    writeJson(file, items.filter((i) => i.id !== id));
    res.status(204).send();
  });
  return r;
};