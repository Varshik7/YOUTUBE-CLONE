import React, { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";
import { useParams, Link } from "react-router-dom";

const Channel = () => {
  const { userid } = useParams();

  const [videos, setVideos] = useState([]);
  const [subscribers, setSubscribers] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const [channelName, setChannelName] = useState("");

  useEffect(() => {
    fetchVideos();
    fetchSubscribers();
    checkSubscription();
  }, [userid]);

const subscribe = async () => {
  await axios.post(`/api/subscriptions/${userid}`);
  alert("Subscription updated");
};

<button onClick={subscribe}>Subscribe</button>

  /* GET USER VIDEOS */
  const fetchVideos = async () => {
  try {
    const res = await axios.get(`/api/videos/user/${userid}`);

    setVideos(res.data);

    // ADD THIS BELOW setVideos
    if (res.data.length > 0) {
      setChannelName(res.data[0].uploadedBy.name);
    }

  } catch (err) {
    console.log(err);
  }
};

  /* GET SUBSCRIBER COUNT */
  const fetchSubscribers = async () => {
    try {
      const res = await axios.get(`/api/subscriptions/count/${userid}`);
      setSubscribers(res.data.count);
    } catch (err) {
      console.log(err);
    }
  };

  /* CHECK IF LOGGED USER SUBSCRIBED */
  const checkSubscription = async () => {
    try {
      const res = await axios.get(`/api/subscriptions/check/${userid}`);
      setSubscribed(res.data.subscribed);
    } catch (err) {
      console.log(err);
    }
  };

  /* SUBSCRIBE / UNSUBSCRIBE */
  const handleSubscribe = async () => {
    try {
      await axios.post(`/api/subscriptions/${userid}`);

      if (!subscribed) {
        setSubscribers(subscribers + 1);
      } else {
        setSubscribers(subscribers - 1);
      }

      setSubscribed(!subscribed);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
    {/* CHANNEL BANNER */}
<div
  style={{
    width: "100%",
    height: "180px",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "10px",
    marginBottom: "20px"
  }}
></div>
      {/* CHANNEL BANNER */}
<img
  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
  alt="channel"
  style={{
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    marginTop: "-50px",
    border: "3px solid white"
  }}
/>

      {/* CHANNEL HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginBottom: "30px",
          borderBottom: "1px solid #ddd",
          paddingBottom: "20px"
        }}
      >

        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0 }}>Travelling Channel</h2>
          <h2 style={{ margin: 0 }}>{channelName}</h2>
          <p style={{ margin: "3px 0", color: "gray" }}>
             @Varshik{userid}
          </p>
        </div>

        <button
          onClick={handleSubscribe}
          style={{
            padding: "10px 18px",
            background: subscribed ? "gray" : "red",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          {subscribed ? "Subscribed ✓" : "Subscribe"}
        </button>
      </div>

      {/* VIDEOS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px"
        }}
      >
        {videos.map((video) => (
          <Link key={video._id} to={`/watch/${video._id}`}>
            <div className="video-card">
              <video width="100%">
                <source
                  src={`http://localhost:5000${video.videoUrl}`}
                  type="video/mp4"
                />
              </video>

              <h4>{video.title}</h4>
              <p>{video.views} views</p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default Channel;