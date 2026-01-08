import express from "express";
import {
  listBanners,
  getBanner,
  createBanner,
  updateBanner,
  deleteBanner,
  reorderBanners,
} from "../controllers/bannerController.js";

import { protect, requireRole } from "../middlewares/authMiddleware.js";
import { imageUpload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get("/", listBanners);
router.get("/:id", getBanner);

// Add `upload.single("file")` for file upload
router.post("/", protect, requireRole("admin", "developer"), imageUpload.single("file"), createBanner);
router.put("/:id", protect, requireRole("admin", "developer"), imageUpload.single("file"), updateBanner);
router.delete("/:id", protect, requireRole("admin", "developer"), deleteBanner);
router.post("/reorder", protect, requireRole("admin", "developer"), reorderBanners);

export default router;
