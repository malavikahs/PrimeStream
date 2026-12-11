
import { Link } from "react-router-dom";
import { Play, Info } from "lucide-react";

export default function Banner() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">PRIMESTREAM ORIGINAL</span>

        <h1>Unlimited Stories.<br />Endless Entertainment.</h1>

        <p>
          Discover exciting movies, blockbuster hits and
          amazing web series. Your entertainment starts here.
        </p>

        <div className="hero-buttons">
          <Link to="/browse" className="primary-btn">
            <Play size={19} fill="currentColor" /> Explore Now
          </Link>

          <Link to="/browse" className="secondary-btn">
            <Info size={19} /> More Details
          </Link>
        </div>
      </div>
    </section>
  );
}
