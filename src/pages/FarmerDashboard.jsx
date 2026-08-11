import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const FarmerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="dashboard-hero">
        <h1 style={{ color: "white", margin: 0 }}>Welcome {user.fullName}</h1>
        <div className="role-badge">Role: Farmer</div>
      </div>

      <div className="card">
        <h2>Your Farm Profile</h2>
        <div className="info-grid">
          <div className="info-item">
            <div className="label">Farm Name</div>
            <div className="value">{user.farmName || "-"}</div>
          </div>
          <div className="info-item">
            <div className="label">Farm Location</div>
            <div className="value">{user.farmLocation || "-"}</div>
          </div>
          <div className="info-item">
            <div className="label">Primary Crop Type</div>
            <div className="value">{user.cropType || "-"}</div>
          </div>
          <div className="info-item">
            <div className="label">City / Province</div>
            <div className="value">
              {user.city}, {user.province}
            </div>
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

export default FarmerDashboard;
