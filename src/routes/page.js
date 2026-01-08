import express from "express";
import { homePageData, aboutPageData } from "../controllers/pageController.js";
const router = express.Router();

router.get("/home", homePageData);
router.get("/about", aboutPageData);

export default router;
