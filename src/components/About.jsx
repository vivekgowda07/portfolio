import "./App.css";

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>

      <p>
        Frontend Engineer with 2.8+ years of experience developing scalable and
        responsive applications using React.js, Next.js, TypeScript and modern
        frontend technologies.
      </p>

      <div className="stats">
        <div className="stat-card">
          <h3>2.8+</h3>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h3>3+</h3>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h3>100+</h3>
          <p>Suppliers</p>
        </div>

        <div className="stat-card">
          <h3>10K+</h3>
          <p>Orders</p>
        </div>
      </div>
    </section>
  );
}
