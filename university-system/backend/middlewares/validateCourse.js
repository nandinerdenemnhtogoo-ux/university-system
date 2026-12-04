const isId = (v) => Number.isInteger(v) && v > 0;

function collectErrors(body, partial) {
  const { code, name, credits, departmentId, teacherId, roomId } = body || {};
  const errors = [];
  const need = (field) => !partial || body[field] !== undefined; 

  if (need("code") && (typeof code !== "string" || !code.trim())) {
    errors.push("code талбар шаардлагатай");
  }
  if (need("name") && (typeof name !== "string" || !name.trim())) {
    errors.push("name талбар шаардлагатай");
  }
  if (need("credits") && (!Number.isInteger(credits) || credits <= 0)) {
    errors.push("credits эерэг бүхэл тоо байх ёстой");
  }
  [["departmentId", departmentId], ["teacherId", teacherId], ["roomId", roomId]].forEach(([k, v]) => {
    if (v !== undefined && v !== null && !isId(v)) errors.push(`${k} эерэг бүхэл тоо эсвэл null байх ёстой`);
  });
  return errors;
}

const build = (partial) => (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Validation failed", errors: ["JSON object илгээнэ үү"] });
  }
  const errors = collectErrors(req.body, partial);
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  next();
};

module.exports = {
  validateCourse: build(false),      
  validateCoursePatch: build(true)  
};