
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { userAPI } from "../services/api";

export default function Profile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [language, setLanguage] = useState("English");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await userAPI.getProfile();
        setName(response.data.name || "");
        setEmail(response.data.email || "");
        setLanguage(response.data.language || "English");
      } catch (error) {
        setMessage(
          error.response?.status === 401
            ? "Please sign in to view your profile."
            : "Unable to load profile."
        );
      }
    }

    loadProfile();
  }, []);

  async function saveProfile(e) {
    e.preventDefault();

    try {
      await userAPI.updateProfile({ name, language });
      setMessage("Profile updated successfully.");
    } catch (error) {
      setMessage("Could not update profile.");
    }
  }

  function logout() {
    localStorage.removeItem("primeToken");
    localStorage.removeItem("primeUser");
    navigate("/login");
  }

  return (
    <>
      <Navbar />
      <main className="auth-page">
        <form className="auth-card" onSubmit={saveProfile}>
          <h1>My Profile</h1>
          <p className="muted">{email}</p>

          <label>Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Preferred Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
            <option>Tamil</option>
            <option>Kannada</option>
          </select>

          {message && <p>{message}</p>}

          <button className="primary-btn full-btn" type="submit">
            Save Changes
          </button>

          <button className="secondary-btn full-btn" type="button" onClick={logout}>
            Sign Out
          </button>
        </form>
      </main>
    </>
  );
}
