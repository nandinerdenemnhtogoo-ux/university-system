const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readJson, writeJson, nextId } = require("../data/db");
const { authenticateToken } = require("../middlewares/auth");
const router = express.Router();

router.post("/register", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  if (!username || !password) return res.status(400).json({ message: "username and password are required" });
  if (password.length < 6) return res.status(400).json({ message: "password must be at least 6 characters" });
  const users = readJson("users");
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ message: "Username already exists" });
  }
  // role-ийг хүсэлтээс АВАХГҮЙ — backend өөрөө "student" гэж тогтооно
  const user = { id: nextId(users), username, passwordHash: await bcrypt.hash(password, 10), role: "student" };
  users.push(user);
  writeJson("users", users);
  res.status(201).json({ id: user.id, username: user.username, role: user.role });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: "username and password are required" });
  const user = readJson("users").find((u) => u.username === username);
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return res.status(401).json({ message: "Invalid username or password" });
  const token = jwt.sign(
    { sub: String(user.id), username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});

router.get("/me", authenticateToken, (req, res) => res.json(req.user));
module.exports = router;