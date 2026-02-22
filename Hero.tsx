import { useEffect, useState } from "react";
import "../styles/hero.css";

const roles = [
  "Computer Science Student",
  "Web Developer",
  "AI & ML Enthusiast",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentRole.charAt(charIndex));
        setCharIndex(charIndex + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setRoleIndex((roleIndex + 1) % roles.length);
      }, 1500);
      return () => clearTimeout(pause);
    }
  }, [charIndex, roleIndex]);

  // Smooth scroll function
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
     <div className="hero-left">
  <h1>Hi, I’m <span>L Sukrutha</span></h1>
  <h2>
    <span className="typing">{text}</span>
    <span className="cursor">|</span>
  </h2>
  <p>
    Passionate Computer Science student focused on building scalable web
    applications, AI-powered systems, and solving real-world problems
    through clean and efficient code.
  </p>

  {/* Buttons inside a floating card */}
  <div className="hero-buttons-card">
  <button className="btn primary" onClick={() => scrollToSection("skills")}>
    💻 Skills
  </button>
  <button className="btn primary" onClick={() => scrollToSection("achievements")}>
    🏆 Achievements
  </button>
  <button className="btn primary" onClick={() => scrollToSection("education")}>
    🎓 Education
  </button>
  <button className="btn primary" onClick={() => scrollToSection("certifications")}>
    📜 Certifications
  </button>
  <button className="btn secondary" onClick={() => scrollToSection("contact")}>
    ✉️ Contact Me
  </button>
</div>

      </div>

      
      {/* RIGHT IMAGE */}
 <div className="hero-right">
  <img src="/Img.jpg" alt="Hero" />
</div>
    </section>
  );
}