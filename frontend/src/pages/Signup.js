import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../Login.css";


export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="login-page"> 
      <div className="login-container"> 
        <h2>Signup</h2>
        <form onSubmit={handleSignup}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          /><br />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          /><br />
          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          /><br />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          /><br />
          <button type="submit">Signup</button>
        </form>

        <div className="signup-section">
          <p>Already have an account?</p>
          <button onClick={() => navigate("/login")}>Login Here</button>
        </div>
      </div>
    </div>
  );
}
