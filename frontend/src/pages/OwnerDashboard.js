import { useEffect, useState } from "react";
import API from "../services/api";
import LogoutButton from "../components/LogoutButton";
import "../index.css"; 

export default function OwnerDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/owner/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) return <p className="loading">Loading...</p>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Top bar */}
        <div className="dashboard-header">
          <h2>Owner Dashboard</h2>
          <div>
            <LogoutButton />
            <button
              className="update-password"
              onClick={() => (window.location.href = "/update-password")}
            >
              Update Password
            </button>
          </div>
        </div>

        {/* Stores Section */}
        <h3>Your Stores</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Average Rating</th>
              <th>Total Ratings</th>
            </tr>
          </thead>
          <tbody>
            {data.stores.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.address}</td>
                <td>{s.averageRating || "-"}</td>
                <td>{s.totalRatings}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Ratings Section */}
        <h3>User Ratings</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Store</th>
              <th>User</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.ratingsByStore.map((r) => (
              <tr key={`${r.store_id}-${r.user_id}`}>
                <td>{r.store_id}</td>
                <td>{r.user_name}</td>
                <td>{r.user_email}</td>
                <td>{r.rating}</td>
                <td>{new Date(r.updated_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
