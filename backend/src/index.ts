import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import apiRoutes from "./routes/api";
import { pool } from "./config/db";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    res.status(500).json({ status: "error", message });
  }
});

app.use("/api", apiRoutes);

app.listen(port, () => {
  console.log("Server Agen Apeet Pandeglang berjalan di port " + port);
});
