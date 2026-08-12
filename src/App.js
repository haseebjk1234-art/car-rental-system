import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CarDetails from "./components/CarDetails";
import BookingForm from "./components/BookingForm";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import About from "./pages/About";
import Login from "./pages/Login";
import BookingConfirmation from "./pages/BookingConfirmation";
import Favourites from "./pages/Favourites";

function ProtectedRoute({ children }) {
  const isLoggedIn =
    localStorage.getItem("loggedIn") === "true";

  return isLoggedIn ? (
    children
  ) : (
    <Navigate to="/" replace />
  );
}

function Layout() {
  const location = useLocation();

  const [user, setUser] = useState(
    localStorage.getItem("user") || ""
  );

  const isLoginPage = location.pathname === "/";

  return (
    <>
      {!isLoginPage && (
        <Navbar
          user={user}
          setUser={setUser}
        />
      )}

      <Routes>
        <Route
          path="/"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cars"
          element={
            <ProtectedRoute>
              <Cars />
            </ProtectedRoute>
          }
        />

        <Route
          path="/car-details"
          element={
            <ProtectedRoute>
              <CarDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favourites"
          element={
            <ProtectedRoute>
              <Favourites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <BookingForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-confirmation"
          element={
            <ProtectedRoute>
              <BookingConfirmation />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      {!isLoginPage && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}