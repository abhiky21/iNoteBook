import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login(props) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(credentials)
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });
    const json = await response.json();
    console.log(json);

    if (json.success) {
      localStorage.setItem("token", json.authtoken);
      navigate("/"); 
    } else {
      alert("Wrong");
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{ width: "380px" }}
      >
        <div className="card-body p-4">
          <h2 className="text-center mb-4 fw-bold text-primary">Login</h2>

          <form onSubmit={handleSubmit} autoComplete="on">
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email
              </label>
              <input
                type="email"
                onChange={onChange}
                value={credentials.email}
                className="form-control rounded-3"
                id="email"
                name="email"
                placeholder="Enter email"
                autoComplete="email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                onChange={onChange}
                value={credentials.password}
                className="form-control rounded-3"
                id="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100 rounded-3 fw-semibold"
            >
              Login
            </button>

            <div className=" fw-semibold fs-6 p-2">
              New user?{" "}
              <Link to="/signup" className="text-decoration-none text-primary">
                Register here
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
