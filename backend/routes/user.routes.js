import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import User from "../models/User.js";
const router = express.Router();

/* Get profile */
router.get("/profile", protect, async (req, res) => {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
});
export const subscribeUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    user.subscribers.push(req.user.id);
    await user.save();

    res.json({ message: "Subscribed successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
};
/* Update profile */
router.put("/profile", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const { name, email } = req.body || {};

        if (name) user.name = name;
        if (email) user.email = email;

        const updatedUser = await user.save();

        res.json({
            message: "Profile updated",
            user: updatedUser
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;