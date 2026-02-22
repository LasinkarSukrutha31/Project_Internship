import ProjectCard from "./ProjectCard";
import "../styles/project.css";

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Online Voting System"
          description="A secure web-based voting platform with Aadhaar authentication and facial recognition to prevent duplicate voting. Voice confirmation improves usability and trust."
          tech={[
            "Python",
            "HTML",
            "OpenCV",
            "Machine Learning",
            "KNN",
            "CSV",
            "Pickle",
          ]}
        />

        <ProjectCard
          title="AI Crossword Puzzle Solver"
          description="An AI-based crossword puzzle game using Constraint Satisfaction Problems (CSP) with real-time word validation and intelligent hints."
          tech={[
            "Python",
            "AI",
            "CSP",
            "Algorithms",
            "Tkinter",
          ]}
        />
      </div>
    </section>
  );
}