import Hero from "../components/Hero";
import BookingForm from "../components/BookingForm";
import FeaturedCars from "../components/WhyChooseUs";
import Testimonials from "../components/Reviews";
import { useLocation } from "react-router-dom";
import "../css/Home.css";

export default function Home() {
  const location = useLocation();
  const selectedCar = location.state?.selectedCar;

  return (
    <div className="home">
      <Hero />
      <BookingForm selectedCar={selectedCar} />
      <FeaturedCars />
      <Testimonials />
    </div>
  );
}