const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const userRoutes = require("./src/routes/user.routes");
const bookRoutes = require("./src/routes/book.routes");
const {
  notFoundHandler,
  errorHandler,
} = require("./src/middleware/error.middleware");
const loggerMiddleware = require("./src/middleware/logger.middleware");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
  }),
);
app.use(morgan("combined"));
app.use(express.json());
app.use(loggerMiddleware);

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Cервер на Express.js + MongoDB на основе REST API",
    version: "1.0.0",
    endpoints: {
      users: {
        getAll: "GET /api/users",
        getById: "GET /api/users/:id",
        create: "POST /api/users",
        update: "PUT /api/users/:id",
        delete: "DELETE /api/users/:id",
      },
      books: {
        getAll: "GET /api/books",
        getById: "GET /api/books/:id",
        create: "POST /api/books",
        update: "PUT /api/books/:id",
        delete: "DELETE /api/books/:id",
      },
    },
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

app.use("*", notFoundHandler);

app.use(errorHandler);

module.exports = app;