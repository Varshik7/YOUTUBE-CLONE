import multer from "multer";
import path from "path";

/* Storage configuration */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");   // files will be stored in uploads folder
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

/* File filter (optional but good) */
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("video")) {
    cb(null, true);
  } else {
    cb(new Error("Only video files allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter
});

export default upload;