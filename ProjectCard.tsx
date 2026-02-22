import "../styles/project.css";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
}

export default function ProjectCard({
  title,
  description,
  tech,
}: ProjectCardProps) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="tech-stack">
        {tech.map((t, index) => (
          <span key={index}>{t}</span>
        ))}
      </div>
    </div>
  );
}