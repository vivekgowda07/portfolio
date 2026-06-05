import "./App.css";

const skills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Redux",
  "HTML5",
  "CSS3",
  "Git",
  "AWS",
  "REST API",
  "Figma",
  "Tailwind",
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
