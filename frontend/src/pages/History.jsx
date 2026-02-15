import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import VideoCard from "../components/VideoCard";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get("/api/history");
      setHistory(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Watch History</h2>
      {history.map((item) => (
        <VideoCard key={item._id} video={item.video} />
      ))}
    </div>
  );
};

export default History;