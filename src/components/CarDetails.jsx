import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/CarDetails.css";

export default function CarDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const car = location.state;

  if (!car) {
    return (
      <div className="no-car">
        <h2>No Car Selected</h2>

        <button onClick={() => navigate("/cars")}>
          Back To Cars
        </button>
      </div>
    );
  }

  const isBooked =
    Number(car.available) === 0 ||
    car.available === false;

  return (
    <div className="details-page">
      <div className="details-card">
        <img
          src={car.image}
          alt={car.name}
          className="details-image"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/700x400";
          }}
        />

        <div className="details-content">
          <div className="title-row">
            <h1>{car.name}</h1>

            <div className="rating">
              ⭐ {car.rating}
            </div>
          </div>

          <span className="type">
            {car.type}
          </span>

          <h2 className="price">
            PKR {Number(car.price).toLocaleString()}/day
          </h2>

          <div className="details-grid">
            <Detail
              title="Model"
              value={car.model}
            />

            <Detail
              title="Condition"
              value={
                car.condition_status ||
                car.condition
              }
            />

            <Detail
              title="AC"
              value={car.ac}
            />

            <Detail
              title="Engine"
              value={car.engine}
            />

            <Detail
              title="Fuel"
              value={car.fuel}
            />

            <Detail
              title="Transmission"
              value={car.transmission}
            />

            <Detail
              title="Seats"
              value={car.seats}
            />

            <Detail
              title="Mileage"
              value={car.mileage}
            />

            <Detail
              title="Color"
              value={car.color}
            />
          </div>

          <div className="features-box">
            <h2>Features</h2>

            <p>✓ {car.features || "N/A"}</p>
          </div>

          {isBooked ? (
            <div className="not-available">
              <h3>❌ Car Not Available</h3>

              {car.availableUntil && (
                <p>
                  Available after:{" "}
                  <b>{car.availableUntil}</b>
                </p>
              )}
            </div>
          ) : (
            <button
              className="book-btn"
              onClick={() => {
                Swal.fire({
                  title: "Car Selected",
                  text: "Continue to booking",
                  icon: "success",
                  confirmButtonColor: "#1E3C72"
                }).then(() => {
                  navigate("/home", {
                    state: {
                      selectedCar: car
                    }
                  });
                });
              }}
            >
              Book This Car
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({ title, value }) {
  return (
    <div className="detail-box">
      <h4>{title}</h4>
      <p>{value || "N/A"}</p>
    </div>
  );
}