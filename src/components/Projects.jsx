import "./App.css";

const projects = [
  {
    title: "Movie Booking",
    tech: "React.js",
  },
  {
    title: "Song Recommender",
    tech: "React + Python",
  },
  {
    title: "Telecom Billing",
    tech: ".NET + React",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.tech}</p>

            <button>View Project</button>
          </div>
        ))}
      </div>
    </section>
  );
}
