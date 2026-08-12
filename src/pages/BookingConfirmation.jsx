import { useLocation, useNavigate } from "react-router-dom";
import "../css/BookingConfirmation.css";

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="no-booking">
        <h2>No Booking Found</h2>
        <button onClick={() => navigate("/cars")}>
          Browse Cars
        </button>
      </div>
    );
  }

  const {
    car,
    pickup,
    dropoff,
    pickupDate,
    dropoffDate,
    price
  } = state;

  return (
    <div className="booking-page">
      <div className="booking-card">
        <div className="success-icon">✓</div>

        <h1>Booking Confirmed</h1>

        <p>
          Thank you for choosing our car rental service.
        </p>

        <div className="details">
          <div className="row">
            <span>Car</span>
            <strong>{car}</strong>
          </div>

          <div className="row">
            <span>Pick-up</span>
            <strong>{pickup}</strong>
          </div>

          <div className="row">
            <span>Drop-off</span>
            <strong>{dropoff}</strong>
          </div>

          <div className="row">
            <span>Pick-up Date</span>
            <strong>{pickupDate}</strong>
          </div>

          <div className="row">
            <span>Return Date</span>
            <strong>{dropoffDate}</strong>
          </div>

          <div className="row total">
            <span>Total Price</span>
            <strong>
              PKR {Number(price).toLocaleString()}
            </strong>
          </div>
        </div>

        <button
          className="home-btn"
          onClick={() => navigate("/home")}
        >
          Go To Home
        </button>
      </div>
    </div>
  );
}