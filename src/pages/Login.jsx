import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
  FaSignInAlt,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

import "./Login.css";


function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();


  // =========================
  // FORM STATE
  // =========================

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = (event) => {
    event.preventDefault();


    if (!email || !password) {
      toast.error(
        "Please enter your email and password."
      );

      return;
    }


    const result = login(
      email,
      password
    );


    if (result.success) {
      toast.success(
        "Login successful!"
      );

      navigate("/");
    } else {
      toast.error(
        result.message
      );
    }
  };


  return (
    <main className="login-page">

      <div className="auth-container">

        <div className="auth-card">

          {/* HEADER */}

          <div className="auth-header">

            <h1>
              Welcome Back
            </h1>

            <p>
              Login to continue shopping.
            </p>

          </div>


          {/* FORM */}

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >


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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="auth-submit-button"
            >

              <FaSignInAlt />

              Login

            </button>

          </form>


          {/* REGISTER */}

          <div className="auth-footer">

            <p>
              Don't have an account?
            </p>

            <Link to="/register">
              Create an Account
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Login;