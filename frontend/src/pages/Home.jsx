import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import { movieAPI, seriesAPI } from "../services/api";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const results = await Promise.allSettled([
          movieAPI.getAll({ page: 0, size: 12 }),
          seriesAPI.getAll({ page: 0, size: 12 })
        ]);

        if (!active) return;

        const movieResult = results[0];
        const seriesResult = results[1];

        if (movieResult.status === "fulfilled") {
          const data = movieResult.value.data;
          setMovies(
            Array.isArray(data) ? data : data?.content || []
          );
        }

        if (seriesResult.status === "fulfilled") {
          const data = seriesResult.value.data;
          setSeries(
            Array.isArray(data) ? data : data?.content || []
          );
        }

        if (
          movieResult.status === "rejected" &&
          seriesResult.status === "rejected"
        ) {
          setError("Unable to connect to the backend.");
        }
      } catch (err) {
        console.error("Home page error:", err);
        if (active) setError("Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <Banner />

      <main className="home-content">
        {error && <p className="error-message">{error}</p>}

        <section className="content-section">
          <h2>Trending Movies</h2>

          {loading ? (
            <p>Loading movies...</p>
          ) : movies.length > 0 ? (
            <div className="movie-grid">
              {movies.map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  type="movie"
                />
              ))}
            </div>
          ) : (
            <p>No movies available.</p>
          )}
        </section>

        <section className="content-section">
          <h2>Popular Web Series</h2>

          {loading ? (
            <p>Loading series...</p>
          ) : series.length > 0 ? (
            <div className="movie-grid">
              {series.map(item => (
                <MovieCard
                  key={item.id}
                  movie={item}
                  type="series"
                />
              ))}
            </div>
          ) : (
            <p>No web series available.</p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
