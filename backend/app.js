import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import mongoose from "mongoose";
import { errorHandler, notFound } from "./middlewares/errorHandlers.js";
import connectDB from "./config/db.js";

// Load environment variables
dotenv.config({ quiet: true });

const app = express();
const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.DB_URI || "mongodb://localhost:27017/users";

// Connect to MongoDB
connectDB(DB_URI);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("tiny"));

// Routes
app.get("/", (req, res) => {
  res.status(200).json({ message: "App running on root directory" });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const server = app.listen(PORT, HOST, () => {
  console.log(`[Server]: Running at http://${HOST}:${PORT}`);
});

// Graceful shutdown
const shutdown = async (signal) => {
  try {
    console.log(`${signal} received. Shutting down gracefully...`);

    await new Promise((resolve) => server.close(resolve));
    console.log("Server closed");

    // Close MongoDB connection
    await mongoose.connection.close();
    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exit(1);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
