import React, { useState } from "react";
import axios from "axios";

const UploadVideo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("video", video);

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/videos/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Video uploaded successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleUpload}>
      <h2>Upload Video</h2>

      <input
        type="text"
        placeholder="Video Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <input
        type="file"
        onChange={(e) => setVideo(e.target.files[0])}
        required
      />

      <br />

      <button type="submit">Upload</button>
    </form>
  );
};

export default UploadVideo;