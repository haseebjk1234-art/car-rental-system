import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/Cars.css";

export default function Cars() {
  const navigate = useNavigate();
  const API = "http://localhost/car-rental-api";

  const [cars, setCars] = useState([]);
  const [filter, setFilter] = useState("All");
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(saved);
  }, []);

  function toggleFavourite(car) {
    let updated;

    const exists = favourites.find(
      (item) => item.id === car.id
    );

    if (exists) {
      updated = favourites.filter(
        (item) => item.id !== car.id
      );
    } else {
      updated = [...favourites, car];
    }

    setFavourites(updated);
    localStorage.setItem(
      "favourites",
      JSON.stringify(updated)
    );
  }

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await fetch(`${API}/cars.php`);
        const data = await response.json();
        setCars(data);
      } catch (error) {
        console.log(error);

        Swal.fire({
          title: "Error",
          text: "Unable to load cars",
          icon: "error"
        });
      }
    }

    loadCars();
  }, []);

  const filters = [
    "All",
    "Sedan",
    "SUV",
    "Hatchback",
    "Luxury"
  ];

  const filteredCars =
    filter === "All"
      ? cars
      : cars.filter((car) => car.type === filter);

  return (
    <div className="cars-page">
      <h1>Our Fleet</h1>

      <div className="filters">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="count">
        {filteredCars.length} Cars Available
      </p>

      <div className="cars-grid">
        {filteredCars.map((car) => (
          <div className="car-card" key={car.id}>
            <img
              src={car.image}
              alt={car.name}
              className="car-image"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/500x300";
              }}
            />

            <div className="car-info">
              <div className="top">
                <h2>{car.name}</h2>

                <div className="right-side">
                  <span className="rating">
                    ⭐ {car.rating}
                  </span>

                  <span
                    className="heart"
                    onClick={() => toggleFavourite(car)}
                  >
                    {favourites.find(
                      (item) => item.id === car.id
                    )
                      ? "❤️"
                      : "🤍"}
                  </span>
                </div>
              </div>

              <div
                className={
                  Number(car.available) === 0
                    ? "status booked"
                    : "status available"
                }
              >
                {Number(car.available) === 0
                  ? "Booked"
                  : "Available"}
              </div>

              <span className="type">
                {car.type}
              </span>

              <div className="specs">
                <span>👥 {car.seats} Seats</span>
                <span>⛽ {car.fuel}</span>
                <span>⚙ {car.transmission}</span>
              </div>

              {Number(car.available) === 0 && (
                <div className="booked-msg">
                  ⚠ Booked Until:
                  <br />
                  <b>{car.availableUntil}</b>
                </div>
              )}

              <div className="bottom">
                <div>
                  <h3>
                    PKR {Number(car.price).toLocaleString()}
                  </h3>
                  <small>/day</small>
                </div>

                <button
                  onClick={() => {
                    if (Number(car.available) === 0) {
                      Swal.fire({
                        title: "Car Not Available",
                        html: `
                          <p>This car is already booked.</p>
                          <p>
                            Available after:
                            <b>${car.availableUntil}</b>
                          </p>
                        `,
                        icon: "error",
                        confirmButtonColor: "#1E3C72"
                      });

                      return;
                    }

                    navigate("/car-details", {
                      state: car
                    });
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}