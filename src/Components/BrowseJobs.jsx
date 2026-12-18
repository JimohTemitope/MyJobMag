import React from "react";
import { Link } from "react-router-dom";
import "./CSS/BrowseJobs.css";
import blackpeople from "../assets/blackpeople.jpeg";
import men from "../assets/men.png";
import lady from "../assets/lady.png";

const BrowseJobs = () => {
  return (
    <>
      <section className="ImageHolders">
        <Link className="Images" to="/create-account">
          <img src={blackpeople} alt="People working together" />
        </Link>

        <Link className="Images" to="/create-account">
          <img src={men} alt="Colleagues collaborating at work" />
        </Link>

        <Link className="Images" to="/create-account">
          <img src={lady} alt="Professional working on a laptop" />
        </Link>
      </section>
    </>
  );
};

export default BrowseJobs;
