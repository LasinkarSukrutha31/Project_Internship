import SkillCard from "./SkillCard";
import "../styles/skills.css";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        <SkillCard name="Java" percent={87} />
        <SkillCard name="Python" percent={91} />
        <SkillCard name="C" percent={80} />
        <SkillCard name="HTML & CSS" percent={85} />
        <SkillCard name="JavaScript" percent={82} />
        <SkillCard name="MERN Stack" percent={78} />
        <SkillCard name="Machine Learning" percent={73} />
        <SkillCard name="MySQL" percent={76} />
      </div>
    </section>
  );
}