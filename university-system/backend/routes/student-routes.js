const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/student-controller");

function validateStudentBody(req, res, next) {
  const { firstName, lastName, email } = req.body;
  if (!firstName || !lastName || !email) {
    return res.status(400).json({
      success: false,
      message: "firstName, lastName, email талбарууд заавал шаардлагатай",
    });
  }
  next();
}

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", validateStudentBody, createStudent);
router.put("/:id", validateStudentBody, updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
