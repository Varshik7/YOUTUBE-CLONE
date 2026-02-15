import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import VideoCard from "../components/VideoCard";

export default function Subscriptions() {

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios.get("/api/subscriptions/feed")
      .then(res => setVideos(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Subscribed Videos</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px"
        }}
      >
        {videos.map(video => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
}