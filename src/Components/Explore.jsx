import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiBookmark } from "react-icons/fi";
import "./CSS/Explore.css";
import { jobs } from "./jobs";

const Explore = () => {
  return (
    <section className="ExploreBottom" aria-labelledby="explore-heading">
      <header className="ExploreSection">
        <h1 id="explore-heading">Explore open roles</h1>
        <p>See examples of the roles you could find and apply for.</p>
      </header>

      <div className="ExploreSection2">
        {jobs.map((job) => (
          <article className="ExploreSection3" key={job.id}>
            <div className="explore-card-top">
              <span className="explore-job-type">{job.type}</span>
              <FiBookmark className="explore-bookmark" aria-hidden="true" />
            </div>
            <h2>{job.title}</h2>
            <p className="explore-job-meta">
              {job.company} · {job.location}
            </p>
            <Link className="explore-job-link" to={`/jobs/${job.id}`}>
              <span>View job</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Explore;
