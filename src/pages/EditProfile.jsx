import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const EditProfile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    fullName: user.fullName || "",
    mobileNumber: user.mobileNumber || "",
    address: user.address || "",
    city: user.city || "",
    province: user.province || "",
    farmName: user.farmName || "",
    farmLocation: user.farmLocation || "",
    cropType: user.cropType || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      await updateProfile(form);
      setSuccess("Profile updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: 640, margin: "0 auto" }}>
        <h1>Edit Profile</h1>
        <p className="subtitle">Update your account information</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label>Full Name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Email Address (read-only)</label>
              <input value={user.email} readOnly />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label>Mobile Number</label>
              <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Address</label>
              <input name="address" value={form.address} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Province</label>
              <input name="province" value={form.province} onChange={handleChange} required />
            </div>
          </div>

          {user.role === "Farmer" && (
            <>
              <h3 style={{ marginTop: 20, marginBottom: 8, fontSize: "1rem" }}>Farmer-Specific Information</h3>
              <div className="form-row">
                <div className="field">
                  <label>Farm Name</label>
                  <input name="farmName" value={form.farmName} onChange={handleChange} />
                </div>
                <div className="field">
                  <label>Farm Location</label>
                  <input name="farmLocation" value={form.farmLocation} onChange={handleChange} />
                </div>
              </div>
              <div className="field">
                <label>Primary Crop Type</label>
                <input name="cropType" value={form.cropType} onChange={handleChange} />
              </div>
            </>
          )}

          <button className="btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
