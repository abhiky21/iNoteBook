import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
    const [credentials, setCredentials] = useState({name:"", email: "", password: "" });
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(credentials)
    const {name, email, password} = credentials;
    const response = await fetch("http://localhost:5000/api/auth/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({name, email, password}),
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
    <div className="d-flex align-items-center justify-content-center vh-100">
  <div className="card shadow-lg border-0 rounded-4" style={{ width: "500px", height: "auto" }}>
    <div className="card-body">
      <h1 className="text-center mb-4 fw-bold">Sign up With iNoteBook</h1>
      <form
        onSubmit={handleSubmit}
        method="signupform"
        action="/signup"
        autoComplete="on"
        id="signupform"
        name="signupform"
      >
        <div className="d-flex flex-column">
          <label htmlFor="name" className="form-label fw-semibold">
            Enter Full Name
          </label>
          <input
          onChange={onChange}
          value={credentials.name}
            type="text"
            className="form-control mb-3"
            name="name"
            id="name"
            autoComplete="name"
          />

          <label htmlFor="email" className="form-label fw-semibold">
            Enter Email Address
          </label>
          <input
          onChange={onChange}
           value={credentials.email}
            type="email"
            className="form-control mb-3"
            name="email"
            id="email"
            autoComplete="email"
          />

          <label htmlFor="password" className="form-label fw-semibold">
            Password
          </label>
          <input
          onChange={onChange}
           value={credentials.password}
            type="password"
            className="form-control mb-3"
            name="password"
            id="password"
            autoComplete="new-password"
          />

          <button
            type="submit"
            className="btn btn-success w-100 mb-3 fw-semibold fs-5 rounded-3"
          >
            Sign-Up
          </button>

          <div className="fw-semibold fs-6">
            Already have an account?{" "}
            <Link to="/login" className="text-decoration-none text-primary">
              Login
            </Link>
          </div>
        </div>
      </form>
    </div>
  </div>
</div>

  );
}
