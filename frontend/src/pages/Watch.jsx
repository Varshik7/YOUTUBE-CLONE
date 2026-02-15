import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../utils/axiosConfig";

const Watch = () => {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [relatedVideos, setRelatedVideos] = useState([]);

  useEffect(() => {
    fetchVideo();
    fetchComments();
    fetchRelatedVideos();
  }, [id]);

  const fetchVideo = async () => {
    const res = await axios.get(`/api/videos/${id}`);
    setVideo(res.data);
  };
  const fetchRelatedVideos = async () => {
  try {
    const res = await axios.get("/api/videos");
    setRelatedVideos(res.data);
  } catch (err) {
    console.log(err);
  }
};
  const fetchComments = async () => {
    const res = await axios.get(`/api/comments/${id}`);
    setComments(res.data);
  };

  const handleLike = async () => {
    await axios.put(`/api/videos/${id}/like`);
    fetchVideo();
  };

  const handleDislike = async () => {
    await axios.put(`/api/videos/${id}/dislike`);
    fetchVideo();
  };

  const addComment = async () => {
    await axios.post(`/api/comments/${id}`, { text });
    setText("");
    fetchComments();
  };

  if (!video) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "auto" }}>

      {/* VIDEO PLAYER */}
      <video width="100%" controls>
        <source
          src={`http://localhost:5000${video.videoUrl}`}
          type="video/mp4"
        />
      </video>

      {/* TITLE */}
      <h2 style={{ marginTop: "15px" }}>{video.title}</h2>
      <p style={{ color: "gray" }}>{video.views} views</p>

      {/* CHANNEL + LIKE BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "10px",
          borderBottom: "1px solid #eee",
          paddingBottom: "15px"
        }}
      >
        <div>
          <b>{video.uploadedBy?.name}</b>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handleLike}>
            👍 {video.likes?.length}
          </button>

          <button onClick={handleDislike}>
            👎 {video.dislikes?.length}
          </button>
        </div>
      </div>

      {/* COMMENTS SECTION */}
      <div style={{ marginTop: "20px" }}>
        <h3>Comments</h3>

        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Add comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ flex: 1, padding: "10px" }}
          />
          <button onClick={addComment}>Post</button>
        </div>
        <div style={{ flex: 1 }}>
  <h3>Related Videos</h3>
  
  {relatedVideos
    .filter((v) => v._id !== id)
    .map((v) => (
      <div key={v._id} style={{ marginBottom: "15px" }}>
        <a href={`/watch/${v._id}`}>
          <p><b>{v.title}</b></p>
        </a>
      </div>
  ))}
</div>

        {comments.map((c) => (
          <div key={c._id} style={{ marginBottom: "10px" }}>
            <b>{c.user?.name}</b>
            <p>{c.text}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Watch;