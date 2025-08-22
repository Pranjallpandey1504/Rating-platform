import { useEffect, useState } from "react";
import API from "../services/api";
import LogoutButton from "../components/LogoutButton";
import "../index.css"; 

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    q: "",
    address: "",
    sortBy: "name",
    sortOrder: "asc",
  });

  const loadStores = () => {
    setLoading(true);
    API.get("/stores", { params: filters })
      .then((res) => setStores(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStores();
    // eslint-disable-next-line
  }, []);

  const handleRate = async (storeId, rating) => {
    try {
      await API.post(`/stores/${storeId}/rating`, { rating });
      loadStores();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to rate");
    }
  };

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = () => loadStores();

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h2>User Dashboard</h2>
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

        {/* Filters */}
        <div className="filters">
          <input
            name="q"
            placeholder="Search by name"
            value={filters.q}
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Search by address"
            value={filters.address}
            onChange={handleChange}
          />
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
          >
            <option value="name">Name</option>
            <option value="address">Address</option>
          </select>
          <select
            name="sortOrder"
            value={filters.sortOrder}
            onChange={handleChange}
          >
            <option value="asc">ASC</option>
            <option value="desc">DESC</option>
          </select>
          <button onClick={handleSearch}>Search</button>
        </div>

        {/* Stores Table */}
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Store</th>
              <th>Address</th>
              <th>Overall Rating</th>
              <th>Your Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.address}</td>
                <td>{s.overallRating || "-"}</td>
                <td>
                  <select
                    value={s.userRating || ""}
                    onChange={(e) => handleRate(s.id, Number(e.target.value))}
                  >
                    <option value="">--rate--</option>
                    {[1, 2, 3, 4, 5].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
