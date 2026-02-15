import express from "express";
import { toggleSubscription } from "../controllers/subscription.controller.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/:channelId", auth, toggleSubscription);

export default router;