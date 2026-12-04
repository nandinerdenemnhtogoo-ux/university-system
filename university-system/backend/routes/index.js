const crud = require("./crud");
const has = (s, q) => String(s || "").toLowerCase().includes(String(q).toLowerCase());
const ADT = ["admin", "teacher"];

// Эрхийн бодлого (Lab 3): жагсаалт харах = нэвтэрсэн бүгд
// Course нь routes/courseRoutes.js дотор.
exports.students = crud({
  file: "students", label: "Student", fields: ["firstName", "lastName", "email"],
  required: ["firstName", "lastName", "email"], writeRoles: ADT, deleteRoles: ["admin"],
  filters: { search: (s, q) => has(s.firstName, q) || has(s.lastName, q) || has(s.email, q) }
});
exports.departments = crud({
  file: "departments", label: "Department", fields: ["code", "name"], required: ["code", "name"]
});
exports.teachers = crud({
  file: "teachers", label: "Teacher", fields: ["firstName", "lastName", "email", "departmentId"],
  required: ["firstName", "lastName", "email", "departmentId"], numbers: ["departmentId"],
  refs: { departmentId: "departments" },
  filters: { departmentId: (t, q) => t.departmentId === Number(q) }
});
exports.rooms = crud({
  file: "rooms", label: "Room", fields: ["code", "building", "capacity"],
  required: ["code", "building", "capacity"], numbers: ["capacity"],
  filters: {
    building: (r, q) => String(r.building) === String(q),
    minCapacity: (r, q) => r.capacity >= Number(q)
  }
});