import express from "express";
import upload from "../middleware/upload.js";
import protect from "../middleware/auth.middleware.js";
import { toggleSubscription } from "../controllers/subscription.controller.js";
import { getMyVideos } from "../controllers/video.controller.js";
import { increaseViews } from "../controllers/video.controller.js";
import auth from "../middleware/auth.middleware.js";

import {
  uploadVideo,
  getAllVideos,
  getVideoById,
  toggleLike,
  toggleDislike,
  getVideosByUser
} from "../controllers/video.controller.js";

const router = express.Router();

/* UPLOAD */
router.post("/upload", protect, upload.single("video"), uploadVideo);

/* ALL VIDEOS */
router.get("/", getAllVideos);

/* USER VIDEOS */
router.get("/user/:userId", getVideosByUser);

/* VIDEO BY ID */
router.get("/:id", getVideoById);

router.get("/myvideos", protect, getMyVideos);

router.put("/view/:id", increaseViews);

// get my videos
router.get("/my", auth, async (req, res) => {
  const videos = await Video.find({ uploadedBy: req.user.id });
  res.json(videos);
});

// delete video
router.delete("/:id", auth, async (req, res) => {
  await Video.findByIdAndDelete(req.params.id);
  res.json({ message: "Video deleted" });
});

// update video
router.put("/:id", auth, async (req, res) => {
  const video = await Video.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(video);
});

/* LIKE / DISLIKE */
router.put("/:id/like", protect, toggleLike);
router.put("/:id/dislike", protect, toggleDislike);

export default router;