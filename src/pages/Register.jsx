import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    register(name, email, password);

    alert("Account created successfully!");

    navigate("/profile");
  };

  return (
    <main className="auth-page">

      <section className="auth-container">

        <div className="auth-card">

          <div className="auth-header">

            <h1>Create Account</h1>

            <p>
              Join ShopEase and start shopping.
            </p>

          </div>


          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* Name */}

            <div className="form-group">

              <label>
                Full Name
              </label>

              <div className="input-wrapper">

                <FaUser />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                />

              </div>

            </div>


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
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                />

              </div>

            </div>


            <button
              type="submit"
              className="auth-submit-button"
            >
              Create Account
            </button>

          </form>


          <p className="auth-switch">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </p>

        </div>

      </section>

    </main>
  );
}

export default Register;