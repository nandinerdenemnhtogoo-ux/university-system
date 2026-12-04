// Lab 2: Relationship matrix (async/await + error handling)
const express = require("express");
const { readJson } = require("../data/db");
const { authenticateToken } = require("../middlewares/auth");
const { httpError } = require("../utils/httpError");

const r = express.Router();

// Хэрэв Mongoose model байвал ашиглана, байхгүй бол JSON-оос уншина
function loadModel(modelName) {
  try {
    return require(`../models/${modelName}`);
  } catch (_) {
    return null;
  }
}

const MODELS = {
  departments: loadModel("Department"),
  teachers: loadModel("Teacher"),
  courses: loadModel("Course"),
  rooms: loadModel("Room"),
};

async function getAllItems(collectionName) {
  const Model = MODELS[collectionName];
  if (Model && typeof Model.find === "function") {
    return await Model.find({}).lean();
  }
  return readJson(collectionName);
}

async function findById(collectionName, id) {
  const numId = Number(id);
  const Model = MODELS[collectionName];
  if (Model && typeof Model.findOne === "function") {
    return await Model.findOne({ id: numId }).lean();
  }
  const items = readJson(collectionName);
  return items.find((x) => Number(x.id) === numId) || null;
}

// parent-ийн дагуух олон child
const many = (path, parentCollection, label, childCollection, fk) => {
  r.get(path, authenticateToken, async (req, res, next) => {
    try {
      const parentId = Number(req.params.id);
      const parent = await findById(parentCollection, parentId);
      if (!parent) {
        throw httpError(404, `${label} not found`);
      }

      const children = await getAllItems(childCollection);
      const filtered = children.filter((c) => Number(c[fk]) === parentId);
      res.json(filtered);
    } catch (err) {
      next(err);
    }
  });
};

many("/departments/:id/teachers", "departments", "Department", "teachers", "departmentId");
many("/departments/:id/courses", "departments", "Department", "courses", "departmentId");
many("/teachers/:id/courses", "teachers", "Teacher", "courses", "teacherId");
many("/rooms/:id/courses", "rooms", "Room", "courses", "roomId");

// course-ийн нэг холбоос
const one = (path, targetCollection, label, fk) => {
  r.get(path, authenticateToken, async (req, res, next) => {
    try {
      const course = await findById("courses", req.params.id);
      if (!course) {
        throw httpError(404, "Course not found");
      }

      const targetId = course[fk];
      const item = targetId != null ? await findById(targetCollection, targetId) : null;
      if (!item) {
        throw httpError(404, `${label} not found`);
      }

      res.json(item);
    } catch (err) {
      next(err);
    }
  });
};

one("/courses/:id/teacher", "teachers", "Teacher", "teacherId");
one("/courses/:id/room", "rooms", "Room", "roomId");
one("/courses/:id/department", "departments", "Department", "departmentId");

module.exports = r;
