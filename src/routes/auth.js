import express from "express";
import { register, login } from "../controllers/authController.js";
import { protect, requireRole } from "../middlewares/authMiddleware.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", protect, async (req, res) => {
  res.json({ user: req.user });
});
// router.delete("/:id", protect, requireRole("admin"), deleteUser);

export default router;
