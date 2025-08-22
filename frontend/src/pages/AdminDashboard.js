import { useEffect, useState } from "react";
import API from "../services/api";
import LogoutButton from "../components/LogoutButton";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [userFilters, setUserFilters] = useState({ name: "", email: "", address: "", role: "", sortBy: "name", sortOrder: "asc" });
  const [storeFilters, setStoreFilters] = useState({ name: "", email: "", address: "", sortBy: "name", sortOrder: "asc" });

  const loadData = () => {
    API.get("/admin/dashboard").then(res => setStats(res.data));
    API.get("/admin/users", { params: userFilters }).then(res => setUsers(res.data));
    API.get("/admin/stores", { params: storeFilters }).then(res => setStores(res.data));
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, []);

  const handleUserFilterChange = (e) => setUserFilters({ ...userFilters, [e.target.name]: e.target.value });
  const handleStoreFilterChange = (e) => setStoreFilters({ ...storeFilters, [e.target.name]: e.target.value });

  if (!stats) return <p>Loading...</p>;

  return (
  <div className="dashboard-page">
    <div className="dashboard-container">
      
      {/* Top bar */}
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div>
          <LogoutButton />
          <button className="update-password" onClick={() => window.location.href="/update-password"}>
            Update Password
          </button>
        </div>
      </div>

      {/* Stats */}
      <p><b>Total Users:</b> {stats.totalUsers}</p>
      <p><b>Total Stores:</b> {stats.totalStores}</p>
      <p><b>Total Ratings:</b> {stats.totalRatings}</p>

      {/* Users Section */}
      <h3>Users</h3>
      <div className="filters">
        <input name="name" placeholder="Filter name" value={userFilters.name} onChange={handleUserFilterChange} />
        <input name="email" placeholder="Filter email" value={userFilters.email} onChange={handleUserFilterChange} />
        <input name="address" placeholder="Filter address" value={userFilters.address} onChange={handleUserFilterChange} />
        <select name="role" value={userFilters.role} onChange={handleUserFilterChange}>
          <option value="">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">User</option>
          <option value="OWNER">Owner</option>
        </select>
        <select name="sortBy" value={userFilters.sortBy} onChange={handleUserFilterChange}>
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="address">Address</option>
          <option value="role">Role</option>
        </select>
        <select name="sortOrder" value={userFilters.sortOrder} onChange={handleUserFilterChange}>
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
        <button onClick={loadData}>Apply</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Address</th><th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Stores Section */}
      <h3>Stores</h3>
      <div className="filters">
        <input name="name" placeholder="Filter name" value={storeFilters.name} onChange={handleStoreFilterChange} />
        <input name="email" placeholder="Filter email" value={storeFilters.email} onChange={handleStoreFilterChange} />
        <input name="address" placeholder="Filter address" value={storeFilters.address} onChange={handleStoreFilterChange} />
        <select name="sortBy" value={storeFilters.sortBy} onChange={handleStoreFilterChange}>
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="address">Address</option>
        </select>
        <select name="sortOrder" value={storeFilters.sortOrder} onChange={handleStoreFilterChange}>
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
        <button onClick={loadData}>Apply</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Address</th>
            <th>Average Rating</th><th>Total Ratings</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.averageRating || "-"}</td>
              <td>{s.totalRatings}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

}
