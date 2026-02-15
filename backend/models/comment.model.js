import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    text: String,
    videoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Video",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);