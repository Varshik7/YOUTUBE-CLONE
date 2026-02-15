import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import UploadVideo from "./pages/UploadVideo";
import Watch from "./pages/Watch";
import MyChannel from "./pages/MyChannel";
import Subscriptions from "./pages/Subscriptions";
import History from "./pages/History";

function App() {

  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const checkToken = () => {
      setToken(localStorage.getItem("token"));
    };
    window.addEventListener("storage", checkToken);
    return () => window.removeEventListener("storage", checkToken);
  }, []);
   
  return (
    <Router>
      <Navbar />
      {token && <Sidebar />}

      <div style={{ marginLeft: "240px", marginTop: "80px", padding: "20px" }}>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/my-channel" element={<MyChannel />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/history" element={<History />} />
          <Route path="/upload" element={<UploadVideo />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <UploadVideo />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-channel"
            element={
              <ProtectedRoute>
                <MyChannel />
              </ProtectedRoute>
            }
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;