import express from "express";
import { getCityDashboard } from "../controllers/cityController.js";

const router = express.Router();

router.get("/city-dashboard", getCityDashboard);

export default router;
