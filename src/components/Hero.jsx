import "./App.css";
import Vivek from "../assets/Vivek.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="intro">Hello, I'm</p>

        <h1>Vivek L</h1>

        <h2>Frontend Engineer</h2>

        <p>
          Frontend Engineer with 2.8+ years of experience building scalable
          React applications.
        </p>

        <div className="buttons">
          <button>Download Resume</button>
          <button href="#contact" className="outline">
            Contact Me
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img className="image" src={Vivek} alt="vivek" />
      </div>
    </section>
  );
}
