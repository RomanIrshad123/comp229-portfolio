import { NavLink } from "react-router-dom";
import logo from "../assets/logo.svg";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__brand">
        <img className="nav__logo" src={logo} alt="Site Logo" />
        <span className="nav__title">My Portfolio</span>
      </div>

      <nav className="nav__links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
