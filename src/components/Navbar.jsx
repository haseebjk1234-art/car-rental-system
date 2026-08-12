import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("user");

    setUser("");
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        <span>🚗</span>
        <span>Car Rental</span>
      </div>

      <div className="nav-links">
        <Link to="/home">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/cars">Cars</Link>

        <Link to="/favourites">
          Favourites
        </Link>

        {user ? (
          <div className="profile">
            <span>
              👤 {user.split("@")[0]}
            </span>

            <button onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <button
            className="login-btn"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;