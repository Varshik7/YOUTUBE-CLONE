import express from "express";
import auth from "../middleware/auth.middleware.js";
import { addHistory, getHistory } from "../controllers/history.controller.js";

const router = express.Router();

router.post("/", auth, addHistory);
router.get("/", auth, getHistory);

export default router;