import "../styles/skills.css";

interface SkillCardProps {
  name: string;
  percent: number;
}

export default function SkillCard({ name, percent }: SkillCardProps) {
  return (
    <div className="skill-card">
      <div
        className="skill-circle"
        style={{
          background: `conic-gradient(#7c3aed ${percent * 3.6}deg, #1e293b 0deg)`,
        }}
      >
        <span>{percent}%</span>
      </div>
      <p>{name}</p>
    </div>
  );
}