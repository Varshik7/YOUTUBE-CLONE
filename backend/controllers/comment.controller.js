import Comment from "../models/comment.model.js";

/* ADD COMMENT */
export const addComment = async (req, res) => {
  try {
    const newComment = new Comment({
      text: req.body.text,
      videoId: req.params.id,
      userId: req.user.id,
    });

    await newComment.save();
    res.status(200).json(newComment);
  } catch (err) {
    res.status(500).json(err);
  }
};

/* GET COMMENTS */
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      videoId: req.params.id,
    }).populate("userId", "name");

    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json(err);
  }
};