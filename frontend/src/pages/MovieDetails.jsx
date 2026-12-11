
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Play, Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { movieAPI, seriesAPI, watchlistAPI } from "../services/api";

export default function MovieDetails() {
  const { type, id } = useParams();

  const [item, setItem] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadDetails() {
      try {
        const response =
          type === "series"
            ? await seriesAPI.getById(id)
            : await movieAPI.getById(id);

        setItem(response.data);

        if (type === "series") {
          const episodeResponse = await seriesAPI.getEpisodes(id);
          setEpisodes(Array.isArray(episodeResponse.data)
            ? episodeResponse.data
            : episodeResponse.data?.content || []);
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load details.");
      }
    }

    loadDetails();
  }, [id, type]);

  async function addToWatchlist() {
    try {
      await watchlistAPI.add({
        contentType: type,
        contentId: Number(id),
      });
      setMessage("Added to your watchlist!");
    } catch (err) {
      setMessage(
        err.response?.status === 401
          ? "Please sign in first."
          : "Could not add to watchlist."
      );
    }
  }

  if (error) return <><Navbar /><main className="page-container">{error}</main></>;
  if (!item) return <><Navbar /><main className="page-container">Loading details...</main></>;

  const title = item.title || "Untitled";
  const banner = item.banner || item.poster;

  return (
    <>
      <Navbar />

      <main className="details-page">
        <div
          className="details-banner"
          style={banner ? { backgroundImage: `linear-gradient(90deg,#080b14 10%,#080b14aa),url("${banner}")` } : {}}
        >
          <div className="details-info">
            <p className="hero-tag">PRIMESTREAM</p>
            <h1>{title}</h1>

            <p className="muted">
              {item.releaseYear || item.release_year || ""}
              {" • "}
              {item.language || ""}
              {" • "}
              {item.rating ? `★ ${item.rating}` : ""}
            </p>

            <p>{item.description || "Discover this title on PrimeStream."}</p>

            <div className="hero-buttons">
              <Link
                className="primary-btn"
                to={`/player/${type}/${id}`}
              >
                <Play size={19} fill="currentColor" />
                Play Now
              </Link>

              <button className="secondary-btn" onClick={addToWatchlist}>
                <Plus size={19} />
                Add to My List
              </button>
            </div>

            {message && <p>{message}</p>}
          </div>
        </div>

        {type === "series" && (
          <section className="home-content">
            <h2>Episodes</h2>
            <div className="episode-list">
              {episodes.map((episode) => (
                <Link
                  key={episode.id}
                  className="episode-item"
                  to={`/player/series/${id}?episode=${episode.id}`}
                >
                  <strong>
                    Episode {episode.number || episode.id}
                  </strong>
                  <span>{episode.title}</span>
                  <Play size={18} />
                </Link>
              ))}
              {episodes.length === 0 && <p>No episodes available.</p>}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
