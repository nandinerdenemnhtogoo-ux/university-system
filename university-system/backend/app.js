const express = require("express");
const app = express();
app.use(express.json());

const courses = [
  { id: "course01", title: "Web Systems", status: "open" }
];

app.get("/api/courses", (req, res) => {
  res.status(200).json(courses);
});

module.exports = app;
