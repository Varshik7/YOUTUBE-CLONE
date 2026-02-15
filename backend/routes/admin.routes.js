import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/admin.middleware.js";

const router = express.Router();

router.get("/admin-test", protect, admin, (req, res) => {
    res.json({ message: "Welcome Admin" });
});

export default router;