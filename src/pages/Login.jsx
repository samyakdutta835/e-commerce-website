import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import "./Login.css";


function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    const result = login(email, password);

    if (result.success) {
      alert("Login successful!");

      navigate("/profile");
    } else {
      alert(result.message);
    }
  };


  return (
    <main className="auth-page">

      <section className="auth-container">

        <div className="auth-card">

          {/* Header */}

          <div className="auth-header">

            <h1>Welcome Back</h1>

            <p>
              Login to continue shopping with ShopEase.
            </p>

          </div>


          {/* Login Form */}

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* Email */}

            <div className="form-group">

              <label>
                Email Address
              </label>

              <div className="input-wrapper">

                <FaEnvelope />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />

              </div>

            </div>


            {/* Password */}

            <div className="form-group">

              <label>
                Password
              </label>

              <div className="input-wrapper">

                <FaLock />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                />

              </div>

            </div>


            {/* Submit */}

            <button
              type="submit"
              className="auth-submit-button"
            >
              Login
            </button>

          </form>


          {/* Register Link */}

          <p className="auth-switch">

            Don't have an account?

            <Link to="/register">
              Create Account
            </Link>

          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;