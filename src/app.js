const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");

const internRoutes = require("./routes/internRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// --- Security middleware ---
app.use(helmet());
app.use(cors());

// Limit request body size to prevent large-payload abuse
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Sanitize req.body / req.params against NoSQL injection ($, . operators)
app.use(mongoSanitize());

// Basic API rate limiting (bonus requirement)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later",
  },
});
app.use("/api", apiLimiter);

// --- Health check ---
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Intern Task Management API is running",
  });
});

// --- Routes ---
app.use("/api/interns", internRoutes);
app.use("/api/tasks", taskRoutes);

// --- 404 + centralized error handling ---
app.use(notFound);
app.use(errorHandler);

module.exports = app;
