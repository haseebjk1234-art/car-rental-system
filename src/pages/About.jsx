import "../css/About.css";

export default function About() {
  return (
    <div className="about-page">
      <section className="about-banner">
        <div className="overlay">
          <h1>About Car Rental</h1>
          <p>Your trusted travel partner across Pakistan</p>
        </div>
      </section>

      <section className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200"
            alt="Car Rental"
          />
        </div>

        <div className="about-text">
          <h2>Who We Are</h2>
          <h3>Pakistan's Trusted Car Rental Company</h3>

          <p>
            Car Rental provides reliable, affordable and comfortable
            vehicles for every journey. We offer economy cars, SUVs and
            luxury vehicles for family trips, business travel and daily use.
          </p>

          <p>
            Our mission is to provide safe, clean and well-maintained
            vehicles with excellent customer support across Pakistan.
          </p>

          <div className="stats">
            <div className="stat">
              <h3>500+</h3>
              <span>Cars</span>
            </div>

            <div className="stat">
              <h3>20K+</h3>
              <span>Customers</span>
            </div>

            <div className="stat">
              <h3>13+</h3>
              <span>Cities</span>
            </div>

            <div className="stat">
              <h3>24/7</h3>
              <span>Support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <h2>Our Services</h2>

        <div className="service-card">
          <div className="service-icon">🚗</div>
          <div className="service-info">
            <h3>Self Drive Rental</h3>
            <p>
              Choose your favorite car and enjoy complete freedom with our
              well-maintained rental vehicles.
            </p>
          </div>
        </div>

        <div className="service-card">
          <div className="service-icon">👨‍✈️</div>
          <div className="service-info">
            <h3>Chauffeur Service</h3>
            <p>
              Professional drivers available for comfortable and stress-free
              travelling.
            </p>
          </div>
        </div>

        <div className="service-card">
          <div className="service-icon">✈️</div>
          <div className="service-info">
            <h3>Airport Transfers</h3>
            <p>
              Reliable pickup and drop services for airports with punctual
              and comfortable rides.
            </p>
          </div>
        </div>

        <div className="service-card">
          <div className="service-icon">🏢</div>
          <div className="service-info">
            <h3>Corporate Rentals</h3>
            <p>
              Special rental solutions for companies, meetings and business
              travel.
            </p>
          </div>
        </div>

        <div className="service-card">
          <div className="service-icon">💍</div>
          <div className="service-info">
            <h3>Event & Wedding Cars</h3>
            <p>
              Premium vehicles available for weddings, events and special
              occasions.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <h2>Get In Touch</h2>

        <div className="contact-row">
          <div className="contact-icon">📍</div>
          <div>
            <h4>Location</h4>
            <p>Abbottabad, Pakistan</p>
          </div>
        </div>

        <div className="contact-row">
          <div className="contact-icon">📞</div>
          <div>
            <h4>Phone</h4>
            <p>+92 300 1234567</p>
          </div>
        </div>

        <div className="contact-row">
          <div className="contact-icon">✉️</div>
          <div>
            <h4>Email</h4>
            <p>info@carrental.pk</p>
          </div>
        </div>
      </section>
    </div>
  );
}