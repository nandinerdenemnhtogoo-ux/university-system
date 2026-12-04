const jwt = require("jsonwebtoken");
function authenticateToken(req, res, next) {
  const h = req.headers.authorization;
  if (!h || !h.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }
  try {
    const p = jwt.verify(h.slice(7), process.env.JWT_SECRET);
    req.user = { id: Number(p.sub), username: p.username, role: p.role };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
module.exports = { authenticateToken };