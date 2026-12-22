import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testDbConnection } from "./config/db.js";
import userRoutes from "./routes/user.route.js";
import labRoutes from "./routes/lab.route.js";
import equipmentRoutes from "./routes/equipment.route.js";
import categoryRoutes from "./routes/category.route.js";
import availabilityRoutes from "./routes/availability.route.js";
import loanRoutes from "./routes/loan.route.js";
dotenv.config();

const app: Application = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes will be mounted here later
app.use("/api/users", userRoutes);
app.use("/api/labs", labRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/loans", loanRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Internal server error" });
});

const startServer = async (): Promise<void> => {
  try {
    await testDbConnection();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
