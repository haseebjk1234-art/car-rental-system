import React from "react";
import "../css/Hero.css";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">
          🚗 Plan Your Trip Now
        </span>

        <h1>
          SAVE BIG <br />
          WITH OUR <br />
          CAR RENTAL
        </h1>

        <p>
          Affordable rates • Premium vehicles • 24/7 Support
        </p>

        <div className="hero-buttons">
          <button
            className="book-btn"
            onClick={() => navigate("/cars")}
          >
            Book Ride
          </button>

          <button
            className="learn-btn"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}