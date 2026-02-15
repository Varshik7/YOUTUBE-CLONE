import Video from "../models/video.model.js";

/* UPLOAD VIDEO */
export const uploadVideo = async (req, res) => {
  try {
    const newVideo = new Video({
      title: req.body.title,
      description: req.body.description,
      videoUrl: `/uploads/${req.file.filename}`,
      uploadedBy: req.user.id
    });

    const savedVideo = await newVideo.save();
    res.status(201).json(savedVideo);
  } catch (err) {
    res.status(500).json(err);
  }
};
export const increaseViews = async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    res.json(video);
  } catch (err) {
    res.status(500).json(err);
  }
};
/* GET ALL VIDEOS */
export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find()
      .populate("uploadedBy", "name")
      .sort({ views: -1 });   // MOST VIEWED FIRST

    res.json(videos);
  } catch (err) {
    res.status(500).json(err);
  }
};

/* GET VIDEO BY ID */
export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate("uploadedBy", "name");

    res.json(video);
  } catch (err) {
    res.status(500).json(err);
  }
};

/* GET VIDEOS BY USER */
export const getVideosByUser = async (req, res) => {
  try {
    const videos = await Video.find({ uploadedBy: req.params.userId })
      .populate("uploadedBy", "name");

    res.json(videos);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getMyVideos = async (req, res) => {
  try {
    const videos = await Video.find({ uploadedBy: req.user.id })
      .populate("uploadedBy", "name");

    res.json(videos);
  } catch (err) {
    res.status(500).json(err);
  }
};

/* LIKE VIDEO */
export const toggleLike = async (req, res) => {
  const video = await Video.findById(req.params.id);

  const liked = video.likes.includes(req.user.id);

  if (liked) {
    video.likes.pull(req.user.id);
  } else {
    video.likes.push(req.user.id);
    video.dislikes.pull(req.user.id);
  }

  await video.save();
  res.json(video);
};

/* DISLIKE VIDEO */
export const toggleDislike = async (req, res) => {
  const video = await Video.findById(req.params.id);

  const disliked = video.dislikes.includes(req.user.id);

  if (disliked) {
    video.dislikes.pull(req.user.id);
  } else {
    video.dislikes.push(req.user.id);
    video.likes.pull(req.user.id);
  }

  await video.save();
  res.json(video);
};