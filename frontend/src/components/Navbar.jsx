
import { Link, NavLink } from "react-router-dom";
import { Search, User, Clapperboard } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <Clapperboard size={27} />
        PRIME<span>STREAM</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/browse">Movies & Series</NavLink>
        <NavLink to="/watchlist">My List</NavLink>
      </div>

      <div className="nav-actions">
        <Link to="/browse" aria-label="Search">
          <Search size={21} />
        </Link>
        <Link to="/login" className="profile-link">
          <User size={20} />
          <span>Sign In</span>
        </Link>
      </div>
    </nav>
  );
}
