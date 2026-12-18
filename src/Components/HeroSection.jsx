import React from "react";
import "./CSS/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <video className="hero-video" autoPlay muted loop playsInline>
        <source src="../assets/vid1.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>Find Your Next Job</h1>

        <p>
          Discover opportunities that match your skills, experience and career
          goals.
        </p>

        <button>Create an Account</button>
      </div>
    </section>
  );
};

export default HeroSection;
