import React from "react";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2 className="footer-logo">
            🚗 CAR <span>Rental</span>
          </h2>

          <p>
            Your trusted car rental partner across Pakistan.
            Affordable, reliable and available 24/7.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#hero">Home</a>
            </li>

            <li>
              <a href="#booking">Book Now</a>
            </li>

            <li>
              <a href="#cars">Cars</a>
            </li>

            <li>
              <a href="#testimonials">
                Testimonials
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 Abbottabad, Pakistan</p>
          <p>📞 +92 300 1234567</p>
          <p>✉ info@carrental.pk</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="/">Facebook</a>
            <a href="/">Instagram</a>
            <a href="/">Twitter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 CAR Rental. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;