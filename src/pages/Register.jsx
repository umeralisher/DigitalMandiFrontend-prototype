import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const initialState = {
  fullName: "",
  email: "",
  mobileNumber: "",
  password: "",
  confirmPassword: "",
  address: "",
  city: "",
  province: "",
  role: "Farmer",
  farmName: "",
  farmLocation: "",
  cropType: "",
};

const Register = () => {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const setRole = (role) => setForm({ ...form, role });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Password and Confirm Password do not match");
      return;
    }

    setSubmitting(true);
    try {
      const user = await register(form);
      navigate(user.role === "Farmer" ? "/farmer-dashboard" : "/buyer-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="card card-narrow" style={{ maxWidth: 640 }}>
        <h1>Create an Account</h1>
        <p className="subtitle">Join Digital Mandi as a Farmer or a Buyer</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="role-toggle">
          <button type="button" className={form.role === "Farmer" ? "active" : ""} onClick={() => setRole("Farmer")}>
            I am a Farmer
          </button>
          <button type="button" className={form.role === "Buyer" ? "active" : ""} onClick={() => setRole("Buyer")}>
            I am a Buyer
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label>Full Name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label>Mobile Number</label>
              <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Complete Address</label>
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

          <div className="form-row">
            <div className="field">
              <label>Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {form.role === "Farmer" && (
            <>
              <h3 style={{ marginTop: 20, marginBottom: 8, fontSize: "1rem" }}>Farmer-Specific Information</h3>
              <div className="form-row">
                <div className="field">
                  <label>Farm Name</label>
                  <input name="farmName" value={form.farmName} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label>Farm Location</label>
                  <input name="farmLocation" value={form.farmLocation} onChange={handleChange} required />
                </div>
              </div>
              <div className="field">
                <label>Primary Crop Type</label>
                <input name="cropType" value={form.cropType} onChange={handleChange} required />
              </div>
            </>
          )}

          <button className="btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Creating Account..." : "Register"}
          </button>
        </form>

        <div className="form-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
