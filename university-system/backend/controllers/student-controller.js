const Student = require("../models/Student");

function buildStudentCode(rawCode, id) {
  if (rawCode && String(rawCode).trim()) {
    return String(rawCode).trim();
  }
  return `STU-${String(id).padStart(3, "0")}`;
}

// GET /api/students (+ ?search=... & ?page=1&limit=5)
async function getAllStudents(req, res, next) {
  try {
    const { search, page, limit } = req.query;
    const filter = {};

    if (search && String(search).trim()) {
      const regex = new RegExp(String(search).trim(), "i");
      filter.$or = [{ firstName: regex }, { lastName: regex }, { code: regex }];
    }

    if (page || limit) {
      const pageNum = Math.max(1, Number(page) || 1);
      const limitNum = Math.max(1, Number(limit) || 10);
      const skip = (pageNum - 1) * limitNum;

      const [items, total] = await Promise.all([
        Student.find(filter).sort({ id: 1 }).skip(skip).limit(limitNum),
        Student.countDocuments(filter),
      ]);

      return res.json({
        success: true,
        data: items,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          totalPages: Math.ceil(total / limitNum),
        },
      });
    }

    const students = await Student.find(filter).sort({ id: 1 });
    res.json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
}

// GET /api/students/:id
async function getStudentById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
    }

    const student = await Student.findOne({ id });
    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Оюутан олдсонгүй" });
    }

    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
}

// POST /api/students
async function createStudent(req, res, next) {
  try {
    const last = await Student.findOne().sort({ id: -1 });
    const nextId = last ? Number(last.id) + 1 : 1;

    const student = await Student.create({
      id: nextId,
      code: buildStudentCode(req.body.code, nextId),
      firstName: String(req.body.firstName).trim(),
      lastName: String(req.body.lastName).trim(),
      email: String(req.body.email).trim().toLowerCase(),
    });

    res.status(201).json({ success: true, data: student });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Давхардсан утга байна (code эсвэл email давхцсан)",
      });
    }
    next(err);
  }
}

// PUT /api/students/:id
async function updateStudent(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
    }

    const existing = await Student.findOne({ id });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Оюутан олдсонгүй" });
    }

    const updatedCode =
      req.body.code && String(req.body.code).trim()
        ? String(req.body.code).trim()
        : existing.code || buildStudentCode("", id);

    const student = await Student.findOneAndUpdate(
      { id },
      {
        code: updatedCode,
        firstName: String(req.body.firstName).trim(),
        lastName: String(req.body.lastName).trim(),
        email: String(req.body.email).trim().toLowerCase(),
      },
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: student });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Давхардсан утга байна (code эсвэл email давхцсан)",
      });
    }
    next(err);
  }
}

// DELETE /api/students/:id
async function deleteStudent(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "ID эерэг бүхэл тоо байх ёстой" });
    }

    const student = await Student.findOneAndDelete({ id });
    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Оюутан олдсонгүй" });
    }

    res.json({ success: true, message: "Оюутан устгагдлаа" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
