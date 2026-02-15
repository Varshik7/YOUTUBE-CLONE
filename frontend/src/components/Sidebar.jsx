import { Link } from "react-router-dom";
import {
  Home,
  Subscriptions,
  History,
  VideoLibrary,
  CloudUpload
} from "@mui/icons-material";

const Sidebar = () => {
  return (
    <div
      style={{
        width: "220px",
        position: "fixed",
        top: "70px",
        left: 0,
        bottom: 0,
        background: "#fff",
        borderRight: "1px solid #eee",
        padding: "20px"
      }}
    >
      <SidebarItem icon={<Home />} text="Home" link="/" />
      <SidebarItem icon={<Subscriptions />} text="Subscriptions" link="/subscriptions" />
      <SidebarItem icon={<History />} text="History" link="/history" />
      <SidebarItem icon={<VideoLibrary />} text="My Channel" link="/my-channel" />
      <SidebarItem icon={<CloudUpload />} text="Upload" link="/upload" />
    </div>
  );
};

const SidebarItem = ({ icon, text, link }) => (
  <Link
    to={link}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "8px",
      textDecoration: "none",
      color: "#000",
      transition: "0.2s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = "#f2f2f2")}
    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
  >
    {icon}
    <span>{text}</span>
  </Link>
);

export default Sidebar;