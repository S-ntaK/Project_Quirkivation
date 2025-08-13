import express from "express";
import { getDailyQuotes } from "../controllers/quotes_controller.js";

const router = express.Router();

router.get("/quotes", getDailyQuotes);

export default router;