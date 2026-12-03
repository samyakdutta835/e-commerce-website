import { useState } from "react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import { isValidDemoPassword } from "../utils/account";

import "./Register.css";


function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const { register } = useAuth();


  // =========================
  // FORM STATES
  // =========================

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (event) => {
    event.preventDefault();


    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      toast.error(
        "Please fill in all fields."
      );

      return;
    }


    if (!isValidDemoPassword(password)) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error(
        "Passwords do not match."
      );

      return;
    }


    const result = await register(name, email, password);


    if (result.success) {
      toast.success(
        "Account created successfully!"
      );

      navigate(location.state?.from || "/", { replace: true });
    } else {
      toast.error(
        result.message
      );
    }
  };


  return (
    <main className="register-page">

      <div className="auth-container">

        <div className="auth-card">


          {/* HEADER */}

          <div className="auth-header">

            <h1>
              Create Account
            </h1>

            <p>
              Join ShopEase and start shopping.
            </p>

          </div>


          {/* FORM */}

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >


            {/* NAME */}

            <div className="auth-input-group">

              <label htmlFor="name">
                Full Name
              </label>

              <div className="auth-input-wrapper">

                <FaUser />

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  autoComplete="name"
                  minLength={2}
                  required
                  onChange={(event) =>
                    setName(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* EMAIL */}

            <div className="auth-input-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="auth-input-wrapper">

                <FaEnvelope />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  autoComplete="email"
                  required
                  onChange={(event) =>
                    setEmail(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="auth-input-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="auth-input-wrapper">

                <FaLock />

                <input
                  id="password"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  onChange={(event) =>
                    setPassword(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="auth-input-group">

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="auth-input-wrapper">

                <FaLock />

                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  autoComplete="new-password"
                  required
                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="auth-submit-button"
            >

              <FaUserPlus />

              Create Account

            </button>

          </form>


          {/* LOGIN */}

          <div className="auth-footer">

            <p>
              Already have an account?
            </p>

            <Link to="/login" state={location.state}>
              Login Instead
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Register;
