
import { Link } from "react-router-dom";
import { Play } from "lucide-react";

export default function MovieCard({ movie, type = "movie" }) {
  const id = movie.id;
  const title = movie.title || "Untitled";
  const poster = movie.poster;

  return (
    <Link
      to={`/details/${type}/${id}`}
      className="movie-card"
    >
      <div className="poster-wrap">
        {poster ? (
          <img src={poster} alt={title} />
        ) : (
          <div className="poster-placeholder">
            <span>{title}</span>
          </div>
        )}

        <div className="poster-overlay">
          <Play size={35} fill="white" />
        </div>
      </div>

      <h3>{title}</h3>

      <p>
        {movie.releaseYear || movie.release_year || "New"}
        {" • "}
        {movie.genre || "Entertainment"}
      </p>
    </Link>
  );
}
