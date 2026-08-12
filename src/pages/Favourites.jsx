import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Cars.css";

export default function Favourites() {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    async function loadFavourites() {
      try {
        const saved =
          JSON.parse(localStorage.getItem("favourites")) || [];

        const response = await fetch(
          "http://localhost/car-rental-api/cars.php"
        );

        const allCars = await response.json();

        const updatedFavourites = saved.map((fav) => {
          const latestCar = allCars.find(
            (car) => car.id === fav.id
          );

          return latestCar || fav;
        });

        setCars(updatedFavourites);

        localStorage.setItem(
          "favourites",
          JSON.stringify(updatedFavourites)
        );
      } catch (error) {
        console.log(error);
      }
    }

    loadFavourites();
  }, []);

  function removeFavourite(id) {
    const updated = cars.filter(
      (car) => car.id !== id
    );

    setCars(updated);

    localStorage.setItem(
      "favourites",
      JSON.stringify(updated)
    );
  }

  return (
    <div className="cars-page">
      <h1>Favourite Cars</h1>

      {cars.length === 0 ? (
        <h2
          style={{
            textAlign: "center",
            marginTop: "50px"
          }}
        >
          No Favourite Cars
        </h2>
      ) : (
        <div className="cars-grid">
          {cars.map((car) => (
            <div className="car-card" key={car.id}>
              <img
                src={car.image}
                alt={car.name}
                className="car-image"
              />

              <div className="car-info">
                <div className="top">
                  <h2>{car.name}</h2>

                  <div className="right-side">
                    <span className="rating">
                      ⭐ {car.rating || 0}
                    </span>

                    <span
                      className="heart"
                      onClick={() =>
                        removeFavourite(car.id)
                      }
                    >
                      ❤️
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

                {Number(car.available) === 0 && (
                  <div className="booked-msg">
                    ⚠ Booked Until:
                    <br />
                    <b>{car.availableUntil}</b>
                  </div>
                )}

                <span className="type">
                  {car.type}
                </span>

                <div className="specs">
                  <span>👥 {car.seats} Seats</span>
                  <span>⛽ {car.fuel}</span>
                  <span>⚙ {car.transmission}</span>
                </div>

                <div className="bottom">
                  <div>
                    <h3>
                      PKR{" "}
                      {Number(car.price).toLocaleString()}
                    </h3>
                    <small>/day</small>
                  </div>

                  <button
                    onClick={() => {
                      if (Number(car.available) === 0) {
                        return;
                      }

                      navigate("/car-details", {
                        state: car
                      });
                    }}
                  >
                    {Number(car.available) === 0
                      ? "Not Available"
                      : "View Details"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}