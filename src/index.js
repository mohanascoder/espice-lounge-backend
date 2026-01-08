import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { sequelize } from "./models/index.js";
import pageRoutes from "./routes/page.js";
import authRoutes from "./routes/auth.js";
import bannerRoutes from "./routes/banner.js";

dotenv.config();
sequelize
  .authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ Database connection error:", err));
const app = express();

app.use(cors());
app.use(express.json());

// Serve uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// Routes
app.get("/", (req, res) => {
  res.send("ESpiceLounge API is running...");
});
app.use("/api/pages", pageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/banners", bannerRoutes);

const PORT = process.env.PORT || 4005;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
