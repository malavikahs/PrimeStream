
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { movieAPI, seriesAPI } from "../services/api";

export default function Browse() {
  const [content, setContent] = useState([]);
  const [type, setType] = useState("movie");
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadContent() {
      setLoading(true);
      setError("");

      try {
        const params = {
          page: 0,
          size: 50,
          q: search || undefined,
          language: language || undefined,
        };

        const response =
          type === "movie"
            ? await movieAPI.getAll(params)
            : await seriesAPI.getAll(params);

        const data = response.data;
        const items = Array.isArray(data)
          ? data
          : data?.content || [];

        if (active) setContent(items);
      } catch (err) {
        console.error(err);
        if (active) {
          setContent([]);
          setError("Could not load content. Check your backend.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, [type, search, language]);

  return (
    <>
      <Navbar />

      <main className="page-container">
        <h1>Explore PrimeStream</h1>
        <p className="muted">Find your next favourite movie or series.</p>

        <div className="browse-controls">
          <div className="search-box">
            <Search size={20} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies and series..."
            />
          </div>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="movie">Movies</option>
            <option value="series">Web Series</option>
          </select>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">All Languages</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Telugu">Telugu</option>
            <option value="Tamil">Tamil</option>
            <option value="Kannada">Kannada</option>
          </select>
        </div>

        {error && <p className="error-message">{error}</p>}

        <section className="content-section">
          <h2>{type === "movie" ? "Movies" : "Web Series"}</h2>

          {loading ? (
            <p>Loading content...</p>
          ) : content.length > 0 ? (
            <div className="movie-grid">
              {content.map((item) => (
                <MovieCard
                  key={item.id}
                  movie={item}
                  type={type}
                />
              ))}
            </div>
          ) : (
            <p className="muted">No matching content found.</p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
