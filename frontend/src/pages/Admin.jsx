
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { adminAPI } from "../services/api";

export default function Admin() {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [series, setSeries] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAdminData() {
      try {
        const results = await Promise.all([
          adminAPI.getDashboard(),
          adminAPI.getUsers(),
          adminAPI.getMovies(),
          adminAPI.getSeries(),
        ]);

        setDashboard(results[0].data);
        setUsers(Array.isArray(results[1].data) ? results[1].data : results[1].data?.content || []);
        setMovies(Array.isArray(results[2].data) ? results[2].data : results[2].data?.content || []);
        setSeries(Array.isArray(results[3].data) ? results[3].data : results[3].data?.content || []);
      } catch (err) {
        console.error(err);
        setError(
          err.response?.status === 403
            ? "Admin access required."
            : "Unable to load admin information."
        );
      }
    }

    loadAdminData();
  }, []);

  return (
    <>
      <Navbar />
      <main className="page-container">
        <h1>Admin Dashboard</h1>

        {error && <p className="error-message">{error}</p>}

        {dashboard && (
          <pre className="dashboard-data">
            {JSON.stringify(dashboard, null, 2)}
          </pre>
        )}

        <div className="admin-stats">
          <div className="stat-card">
            <h2>{users.length}</h2>
            <p>Users</p>
          </div>
          <div className="stat-card">
            <h2>{movies.length}</h2>
            <p>Movies</p>
          </div>
          <div className="stat-card">
            <h2>{series.length}</h2>
            <p>Series</p>
          </div>
        </div>

        <h2>Registered Users</h2>
        <div className="admin-table">
          {users.map((user) => (
            <div className="admin-row" key={user.id}>
              <span>{user.name}</span>
              <span>{user.email}</span>
              <span>{user.role}</span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
