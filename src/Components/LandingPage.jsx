import React from "react";
import { Link } from "react-router-dom";
import "./CSS/LandingPage.css";
import { IoLocationOutline } from "react-icons/io5";
import { LuBriefcaseBusiness } from "react-icons/lu";
import vid1 from "../assets/vid1.mp4";

const LandingPage = () => {
  return (
    <>
      <section className="HeroSection1">
        <article className="ArticleHolders">
          <article className="HeroSectionLeft">
            <div className="h1">
              <h1>
                Find your next
                <br />
                job.
              </h1>
              <p>
                Discover opportunities across Nigeria and apply for roles
                <br className="desktop-break" />
                that fit your skills.
              </p>
            </div>
            <div className="hero-actions">
              <Link to="/create-account">How to start</Link>
              <Link to="/about">About MyJobMag</Link>
            </div>
            <div className="location">
              <IoLocationOutline className="icons" />
              <p>Popular locations</p>
              <button type="button">Lagos</button>
              <button type="button">Abuja</button>
              <button type="button" className="port-harcourt">
                Port Harcourt
              </button>
              <button type="button">Remote</button>
            </div>
          </article>
          <article className="HeroSection1Right">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src={vid1} type="video/mp4" />
            </video>
          </article>
        </article>
        <article className="ArticleBottom">
          <article className="HeroSection">
            <h1>Browse Job by Field</h1>
            <p>Start with the type of work you want to do</p>
          </article>
          <article className="HeroSection2">
            <Link className="HeroSection3" to="/create-account">
              <LuBriefcaseBusiness className="icon" />
              <p>Design & Creative</p>
              <span>Design, content and media roles </span>
            </Link>

            <Link
              className="HeroSection3 middle-field-card"
              to="/create-account"
            >
              <LuBriefcaseBusiness className="icon" />
              <p>Business Operations</p>
              <span>Admin, finance and operation roles</span>
            </Link>

            <Link className="HeroSection3" to="/create-account">
              <LuBriefcaseBusiness className="icon" />
              <p>Technology</p>
              <span>Engineering, product and data roles</span>
            </Link>
          </article>
        </article>
      </section>
    </>
  );
};

export default LandingPage;
