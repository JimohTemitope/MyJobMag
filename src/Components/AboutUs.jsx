import React from "react";
import lady from "../assets/Lady.png";
import "./CSS/AboutUs.css";

const aboutItems = [
  {
    label: "Our mission",
    title: "Make job search simpler",
    description:
      "Help people take the next step in their careers with less guesswork.",
  },
  {
    label: "What we do",
    title: "Bring the essentials together",
    description:
      "Search by role, company, or location, then review job details and apply in one place.",
  },
  {
    label: "Who it’s for",
    title: "Support your next move",
    description:
      "Find opportunities whether you’re starting out, returning to work, or changing careers.",
  },
];

const AboutUs = () => {
  return (
    <section className="about-us" aria-labelledby="about-us-heading">
      <div className="about-us-copy">
        <header className="about-us-header">
          <h1 id="about-us-heading">About Us</h1>
          <p>We help people find their next job and apply with confidence.</p>
        </header>
        <div className="about-us-cards">
          {aboutItems.map((item) => (
            <article className="about-us-card" key={item.label}>
              <span>{item.label}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="about-us-visual">
        <img src={lady} alt="Job seeker working on her laptop" />
      </div>
    </section>
  );
};

export default AboutUs;
