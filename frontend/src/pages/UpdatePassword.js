import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../Login.css"; 

export default function UpdatePassword() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.patch("/auth/update-password", form);
      setMessage("Password updated successfully ✅");
      setTimeout(() => navigate("/login"), 1500); // redirect after success
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed ❌");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Update Password</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={form.currentPassword}
            onChange={handleChange}
          /><br />
          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={form.newPassword}
            onChange={handleChange}
          /><br />
          <button type="submit">Update</button>
        </form>

        {message && <p style={{ marginTop: "10px" }}>{message}</p>}

        <div className="signup-section">
          <p>Back to Login?</p>
          <button onClick={() => navigate("/login")}>Login</button>
        </div>
      </div>
    </div>
  );
}
