import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();
  <button onClick={() => navigate("/upload")}>
  Upload
</button>
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="navbar">

      {/* LEFT */}
      <div className="nav-left">
        <h2 className="logo" onClick={() => navigate("/")}>
          YouTube 
        </h2>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <input type="text" placeholder="Search videos..." />
        <button className="search-btn">Search</button>
      </div>

      {/* RIGHT PROFILE */}
      <div className="nav-right">

        <div className="profile" onClick={() => setOpen(!open)}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
          />
        </div>

        {open && (
          <div className="dropdown">
            <p onClick={() => navigate("/my-channel")}>My Channel</p>
            <p onClick={handleLogout}>Logout</p>
          </div>
        )}

      </div>

    </div>
  );
};

export default Navbar;