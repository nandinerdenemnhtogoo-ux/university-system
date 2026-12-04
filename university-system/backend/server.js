require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const connectDB = require("./config/db");
const logger = require("./middlewares/logger");
const { errorHandler, notFound } = require("./middlewares/errorHandler");
const routes = require("./routes");
const courseRoutes = require("./routes/courseRoutes");
const studentRoutes = require("./routes/student-routes");

const app = express();

// 1) CORS — route-уудаас ӨМНӨ. Origin-уудыг .env-ээс авна (dev/production-д өөр)
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3001")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["X-Total-Count", "X-Page", "X-Limit"],
  })
);

// 2) Body parser, 3) Logger
app.use(express.json());
app.use(logger);

// Swagger UI (YAML файлыг уншиж баримтжуулалт харуулна; route үүсгэхгүй)
const swaggerDocument = YAML.load(path.join(__dirname, "swagger", "openapi.yaml"));
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument, {
    swaggerOptions: { persistAuthorization: true },
  })
);

app.get("/", (req, res) => res.json({ message: "University Course Management API" }));

// 4) API route-ууд
const api = express.Router();
api.use("/auth", require("./routes/auth"));
api.use("/public", require("./routes/public"));
api.use("/courses", courseRoutes);
api.use("/students", studentRoutes);
if (routes && routes.departments) api.use("/departments", routes.departments);
if (routes && routes.teachers) api.use("/teachers", routes.teachers);
if (routes && routes.rooms) api.use("/rooms", routes.rooms);
api.use("/", require("./routes/relations"));

// Алдаа error handler руу яаж дамждагийг үзүүлэх demo
api.get("/demo-error", (req, res, next) => {
  const error = new Error("Жишээ серверийн алдаа");
  error.statusCode = 500;
  next(error);
});

app.use("/api", api);
app.use("/", api);

// 5) 404 handler, 6) Error handler — ХАМГИЙН СҮҮЛД
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend: http://localhost:${PORT}`);
    console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    console.log(`CORS origins: ${allowedOrigins.join(", ")}`);
  });
});
