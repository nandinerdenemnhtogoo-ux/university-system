// npm run seed  -> data/*.json файлуудыг бэлтгэнэ (нууц үгийг bcrypt hash-ээр)
const bcrypt = require("bcryptjs");
const { writeJson } = require("../data/db");

writeJson("users", [
  { id: 1, username: "admin", passwordHash: bcrypt.hashSync("Admin123!", 10), role: "admin" },
  { id: 2, username: "teacher1", passwordHash: bcrypt.hashSync("Teacher123!", 10), role: "teacher" },
  { id: 3, username: "student1", passwordHash: bcrypt.hashSync("Student123!", 10), role: "student" }
]);
writeJson("students", [
  { id: 1, firstName: "Bat", lastName: "Dorj", email: "bat@example.com" },
  { id: 2, firstName: "Saraa", lastName: "Bold", email: "saraa@example.com" }
]);
writeJson("departments", [
  { id: 1, code: "IT", name: "Informatics" },
  { id: 2, code: "MA", name: "Mathematics" }
]);
writeJson("teachers", [
  { id: 1, firstName: "Ulambayar", lastName: "Turtogtokh", email: "ulambayar@msue.edu.mn", departmentId: 1 },
  { id: 2, firstName: "Urtnasan", lastName: "Gantogtokh", email: "urtnasan@msue.edu.mn", departmentId: 1 }
]);
writeJson("rooms", [
  { id: 1, code: "2201", building: "2", capacity: 35 },
  { id: 2, code: "2202", building: "2", capacity: 35 },
  { id: 3, code: "12601", building: "12", capacity: 50 }
]);
writeJson("courses", [
  { id: 1, code: "M.SW322", name: "Web system and technology", credits: 3, departmentId: 1, teacherId: 1, roomId: 1 },
  { id: 2, code: "M.SW317", name: "Computer modelling and simulations", credits: 3, departmentId: 1, teacherId: 2, roomId: 2 }
]);
console.log("Seed OK: admin/Admin123!  teacher1/Teacher123!  student1/Student123!");
