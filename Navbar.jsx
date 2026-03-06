import { Link } from "react-router-dom";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Women Power</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/library">Library</Link>
        <LanguageToggle />
      </div>
    </nav>
  );
}