function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  const statusCode = err.statusCode || err.status || 500;
  if (statusCode >= 500) console.error(err.stack || err);

  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal server error" : err.message
  });
}

function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

module.exports = { errorHandler, notFound };