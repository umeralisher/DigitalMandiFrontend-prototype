import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="page">
      <div className="landing-hero">
        <h1>Welcome to Digital Mandi</h1>
        <p className="subtitle">
          A smart agricultural marketplace connecting Farmers directly with Buyers.
        </p>
        <div className="hero-buttons" style={{ justifyContent: "center" }}>
          <Link to="/register" className="primary" style={{ background: "#f9a825", color: "#1b5e20" }}>
            Get Started
          </Link>
          <Link
            to="/login"
            className="secondary"
            style={{ background: "#e8f5e9", color: "#1b5e20", border: "1px solid #c8e6c9" }}
          >
            I already have an account
          </Link>
        </div>

        <div className="feature-grid">
          <div className="card">
            <h3>For Farmers</h3>
            <p className="subtitle" style={{ marginBottom: 0 }}>
              Register your farm, manage your profile, and get ready to reach buyers directly.
            </p>
          </div>
          <div className="card">
            <h3>For Buyers</h3>
            <p className="subtitle" style={{ marginBottom: 0 }}>
              Create an account to browse produce and connect with local farmers.
            </p>
          </div>
          <div className="card">
            <h3>Secure &amp; Simple</h3>
            <p className="subtitle" style={{ marginBottom: 0 }}>
              Your data is protected with secure authentication and encrypted passwords.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
