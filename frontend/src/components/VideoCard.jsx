import { Link } from "react-router-dom";
import "./VideoCard.css";

const VideoCard = ({ video }) => {
  return (
    <Link to={`/watch/${video._id}`} style={{ textDecoration: "none", color: "black" }}>
      <div className="video-card">

        <video className="video-thumbnail">
          <source src={`http://localhost:5000${video.videoUrl}`} type="video/mp4" />
        </video>

        <div className="video-info">
          <div className="video-title">{video.title}</div>
          <div>{video.views || 0} views</div>
        </div>

      </div>
    </Link>
  );
};

export default VideoCard;