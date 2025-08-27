import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./api/v1/notes.js";
import { connectMongo } from "./config/mongo.js";

//บอกระบบว่าเราจะใช้ .env ต้องเรียกใช้ function ด้านบนสุด
dotenv.config();

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ], // frontend domain
};

app.use(cors(corsOptions));

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/", apiRoutes);

app.use((req, res, next) => {
  const error = new Error("Not Found...");
  error.status = 404;
  next(error);
});

//Centralized error handling middleware -> ต้อง set parameter ให้ครบ 4 ตัว ไม่ว่าจะใช้หรือไม่
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = 3001;

(async () => {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} ✅ 🙌`);
    });
  } catch (err) {
    console.error("Startup Error:", err);
    process.exit(1); //best practice เมื่อ error ให้ exit แต่แม้ไม่ใส่โดยส่วนใหญ่ก็จะ exit ให้อัตโนมัติอยู่แล้ว
  }
})();
