import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/Login.css";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    if (!email || !password || (isSignup && !name)) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill all fields.",
        confirmButtonColor: "#1E3C72"
      });
      return;
    }

    if (password.length < 8) {
      Swal.fire({
        icon: "warning",
        title: "Weak Password",
        text: "Password must be at least 8 characters.",
        confirmButtonColor: "#1E3C72"
      });
      return;
    }

    try {
      const url = isSignup
        ? "http://localhost/car-rental-api/register.php"
        : "http://localhost/car-rental-api/login.php";

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullname: name,
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (!data.success) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: data.message,
          confirmButtonColor: "#1E3C72"
        });
        return;
      }

      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("user", email);

      setUser(email);

      Swal.fire({
        icon: "success",
        title: isSignup
          ? "Account Created!"
          : "Login Successful!",
        text: "Welcome to Car Rental System.",
        confirmButtonColor: "#1E3C72"
      }).then(() => {
        navigate("/home");
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: error.message,
        confirmButtonColor: "#1E3C72"
      });
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-icon">🚗</div>

        <h2>
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        <p>
          {isSignup
            ? "Create your account to continue"
            : "Login to continue"}
        </p>

        <form onSubmit={submit}>
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="switch">
          {isSignup ? (
            <>
              Already have an account?
              <span onClick={() => setIsSignup(false)}>
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?
              <span onClick={() => setIsSignup(true)}>
                Sign Up
              </span>
            </>
          )}
        </div>

        {!isSignup && (
          <div className="demo">
            <h4>Demo Login</h4>
            <p>Email : admin@gmail.com</p>
            <p>Password : 12345678</p>
          </div>
        )}
      </div>
    </div>
  );
}