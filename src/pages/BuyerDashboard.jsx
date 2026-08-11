import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const BuyerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="dashboard-hero">
        <h1 style={{ color: "white", margin: 0 }}>Welcome {user.fullName}</h1>
        <div className="role-badge">Role: Buyer</div>
      </div>

      <div className="card">
        <h2>Your Account</h2>
        <div className="info-grid">
          <div className="info-item">
            <div className="label">Email</div>
            <div className="value">{user.email}</div>
          </div>
          <div className="info-item">
            <div className="label">Mobile Number</div>
            <div className="value">{user.mobileNumber}</div>
          </div>
          <div className="info-item">
            <div className="label">City / Province</div>
            <div className="value">
              {user.city}, {user.province}
            </div>
          </div>
          <div className="info-item">
            <div className="label">Address</div>
            <div className="value">{user.address}</div>
          </div>
        </div>
        <p style={{ marginTop: 20 }}>
          <Link to="/edit-profile" className="btn-link">
            Edit Profile &rarr;
          </Link>
        </p>
      </div>
    </div>
  );
};

export default BuyerDashboard;
