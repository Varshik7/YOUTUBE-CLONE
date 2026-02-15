import express from "express";
import Channel from "../models/channel.model.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

/* create channel */
router.post("/create", auth, async (req, res) => {
  const channel = await Channel.create({
    name: req.body.name,
    owner: req.user.id
  });
  res.json(channel);
});

/* get my channel */
router.get("/my", auth, async (req, res) => {
  const channel = await Channel.findOne({ owner: req.user.id });
  res.json(channel);
});

export default router;