import "../styles/navbar.css";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LOGO */}
      <a href="#home" className="logo">
        <img src="Logo.jpg" alt="LS Logo" />
      </a>

      {/* MENU */}
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* SOCIAL ICONS */}
      <div className="nav-actions">
        <a
          href="https://www.linkedin.com/in/lasinkar-sukrutha-036017308/"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-btn"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:sukruthasukulasinkar31@gmail.com"
          className="icon-btn"
        >
          <FaEnvelope />
        </a>
      </div>
    </nav>
  );
}