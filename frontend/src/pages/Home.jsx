import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import VideoCard from "../components/VideoCard";
import "./Home.css";

const Home = () => {

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await axios.get("/api/videos");
      setVideos(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Recommended Videos</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Home;