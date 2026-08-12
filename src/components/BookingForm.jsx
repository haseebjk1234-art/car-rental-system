import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/Booking.css";

export default function BookingForm({ selectedCar }) {
  const navigate = useNavigate();

  const [car, setCar] = useState(
    selectedCar?.name || ""
  );
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [dropoffDate, setDropoffDate] = useState("");

  const today = new Date()
    .toISOString()
    .split("T")[0];

  const locations = [
    "Abbottabad",
    "Islamabad",
    "Rawalpindi",
    "Lahore",
    "Karachi",
    "Peshawar",
    "Multan",
    "Quetta",
    "Faisalabad",
    "Sialkot",
    "Murree",
    "Hunza"
  ];

  async function submitBooking() {
    if (
      !car ||
      !pickup ||
      !dropoff ||
      !pickupDate ||
      !dropoffDate
    ) {
      Swal.fire({
        icon: "warning",
        title: "Incomplete Details",
        text: "Please fill all booking information.",
        confirmButtonColor: "#1E3C72"
      });
      return;
    }

    if (!selectedCar) {
      Swal.fire({
        icon: "warning",
        title: "No Car Selected",
        text: "Please select a car first.",
        confirmButtonColor: "#1E3C72"
      });
      return;
    }

    const start = new Date(pickupDate);
    const end = new Date(dropoffDate);

    if (end <= start) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Dates",
        text: "Return date must be after the pick-up date.",
        confirmButtonColor: "#1E3C72"
      });
      return;
    }

    const dailyPrice = Number(selectedCar.price);

    const days = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    const totalDays = days > 0 ? days : 1;
    const totalPrice = dailyPrice * totalDays;

    const result = await Swal.fire({
      title: "Confirm Booking?",
      html: `
        <div style="text-align:left">
          <p>🚗 <b>Car:</b> ${car}</p>
          <p>📍 <b>Pickup:</b> ${pickup}</p>
          <p>📍 <b>Dropoff:</b> ${dropoff}</p>
          <p>📅 <b>Days:</b> ${totalDays}</p>
          <p>💰 <b>Total:</b> PKR ${totalPrice.toLocaleString()}</p>
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Book Now",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#1E3C72"
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      const bookingResponse = await fetch(
        "http://localhost/car-rental-api/booking.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            car: car,
            pickup: pickup,
            dropoff: dropoff,
            pickupDate: pickupDate,
            dropoffDate: dropoffDate,
            price: totalPrice
          })
        }
      );

      const bookingData =
        await bookingResponse.json();

      if (!bookingData.success) {
        throw new Error(bookingData.message);
      }

      const updateResponse = await fetch(
        "http://localhost/car-rental-api/booking.php",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            id: selectedCar.id,
            availableUntil: dropoffDate
          })
        }
      );

      const updateData =
        await updateResponse.json();

      if (!updateData.success) {
        throw new Error(updateData.message);
      }

      await Swal.fire({
        icon: "success",
        title: "Booking Confirmed",
        text: "Your car has been booked.",
        confirmButtonColor: "#1E3C72"
      });

      navigate("/booking-confirmation", {
        state: {
          car,
          pickup,
          dropoff,
          pickupDate,
          dropoffDate,
          price: totalPrice
        }
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: error.message,
        confirmButtonColor: "#1E3C72"
      });
    }
  }

  return (
    <section className="booking-section">
      <div className="booking-box">
        <h2>Book Your Ride</h2>

        <p>Complete your booking details</p>

        <div className="selected-car">
          🚗 Selected Car:{" "}
          <b>{selectedCar?.name || "No car selected"}</b>
        </div>

        <div className="booking-grid">
          <div className="booking-column">
            <label>📍 Pick-up Location</label>

            <select
              value={pickup}
              onChange={(e) =>
                setPickup(e.target.value)
              }
            >
              <option value="">
                Select Location
              </option>

              {locations.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="booking-column">
            <label>📅 Pick-up Date</label>

            <input
              type="date"
              min={today}
              value={pickupDate}
              onChange={(e) => {
                setPickupDate(e.target.value);

                if (
                  dropoffDate &&
                  e.target.value >= dropoffDate
                ) {
                  setDropoffDate("");
                }
              }}
            />
          </div>

          <div className="booking-column">
            <label>📍 Drop-off Location</label>

            <select
              value={dropoff}
              onChange={(e) =>
                setDropoff(e.target.value)
              }
            >
              <option value="">
                Select Location
              </option>

              {locations.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="booking-column">
            <label>📅 Return Date</label>

            <input
              type="date"
              min={pickupDate || today}
              value={dropoffDate}
              onChange={(e) =>
                setDropoffDate(e.target.value)
              }
            />
          </div>

          <button
            className="booking-btn"
            onClick={submitBooking}
          >
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}