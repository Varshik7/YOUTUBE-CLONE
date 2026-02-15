import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import VideoCard from "../components/VideoCard";

const MyChannel = () => {
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [name, setName] = useState("");

  const fetchChannel = async () => {
    try {
      const res = await axios.get("/api/channel/my");
      setChannel(res.data);
    } catch (err) {}
  };

  const fetchVideos = async () => {
    try {
      const res = await axios.get("/api/videos/my");
      setVideos(res.data);
    } catch (err) {}
  };

  const createChannel = async () => {
    const res = await axios.post("/api/channel/create", { name });
    setChannel(res.data);
  };

  useEffect(() => {
    fetchChannel();
    fetchVideos();
  }, []);

  if (!channel) {
    return (
      <div>
        <h2>Create Channel</h2>
        <input
          placeholder="Channel name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createChannel}>Create</button>
      </div>
    );
  }

  return (
    <div>
      <h2>{channel.name} Channel</h2>

      <h3>My Videos</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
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

export default MyChannel;