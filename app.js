require("dotenv").config();
const express = require("express");

const usersRouter = require("./routes/users");
const categoriesRouter = require("./routes/categories");
const productsRouter = require("./routes/products");
const transactionsRouter = require("./routes/transactions");
const authRouter = require("./routes/auth"); // ini yang belum ada

const errorHandler = require("./middleware/errorHandler"); // import error handler

const app = express();
const { testConnection } = require("./config/database");

app.use(express.json());

// routes
app.use("/auth", authRouter);        // tambahan baru
app.use("/users", usersRouter);
app.use("/categories", categoriesRouter);
app.use("/products", productsRouter);
app.use("/transactions", transactionsRouter);

// 404 handler — format konsisten dengan errorHandler
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route tidak ditemukan",
  });
});

// global error handler — HARUS paling bawah, pakai yang dari middleware
app.use(errorHandler);

const start = async () => {
  await testConnection();
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
};

start();