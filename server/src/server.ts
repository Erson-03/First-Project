import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";
import loanRoutes from "./routes/loans.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 5000);

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use(express.json());

app.use("/api/loans", loanRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (_req, res) => {
  res.json({
    message: "Patriot Pacific backend is running.",
  });
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(500).json({
      status: "error",
      database: "disconnected",
    });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});