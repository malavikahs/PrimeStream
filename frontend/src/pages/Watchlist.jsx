
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { watchlistAPI } from "../services/api";

export default function Watchlist() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("Loading your list...");

  async function loadWatchlist() {
    try {
      const response = await watchlistAPI.getAll();
      const data = response.data;

      setItems(
        Array.isArray(data) ? data : data?.content || []
      );
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.status === 401
          ? "Please sign in to view your watchlist."
          : "Unable to load your watchlist."
      );
    }
  }

  useEffect(() => {
    loadWatchlist();
  }, []);

  async function removeItem(id) {
    try {
      await watchlistAPI.remove(id);
      setItems((current) => current.filter((item) => item.id !== id));
    } catch (error) {
      setMessage("Could not remove this item.");
    }
  }

  return (
    <>
      <Navbar />
      <main className="page-container">
        <h1>My Watchlist</h1>
        <p className="muted">Your saved entertainment.</p>

        {message && <p>{message}</p>}

        <div className="watchlist-grid">
          {items.map((item) => (
            <article className="watchlist-item" key={item.id}>
              {item.poster && (
                <img src={item.poster} alt={item.title || "Saved content"} />
              )}

              <div>
                <h3>{item.title || `Saved item #${item.contentId || item.id}`}</h3>
                <p className="muted">{item.contentType || "Content"}</p>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        {!message && items.length === 0 && (
          <p className="muted">Your watchlist is empty.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
