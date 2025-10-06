import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";
dotenv.config();
// import { config } from "./config/environment";
// import { errorHandler } from "./middleware/errorHandler";

// Import routes
import authRoutes from "./routes/auth.routes";
import batchRoutes from "./routes/batch.routes";

const app = express();
const prisma = new PrismaClient();

// Security middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

// // Rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // limit each IP to 100 requests per windowMs
// });
// app.use("/api/", limiter);

// Basic middleware
// app.use(compression());
// app.use(morgan("combined", { stream: { write: logger.info.bind(logger) } }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Health check
app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "OK", timestamp: new Date().toISOString() });
  } catch (error) {
    res
      .status(503)
      .json({ status: "ERROR", error: "Database connection failed" });
  }
});

// Routes
app.use("/api/v2/auth", authRoutes);
// app.use("/api/v2/batches", batchRoutes);

// Error handling
// app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
