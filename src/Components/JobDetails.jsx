import React from "react";
import { Link, useParams } from "react-router-dom";
import { jobs } from "./jobs";
import Header from "./Header";
import Footer from "./Footer";
import "./CSS/JobDetails.css";

const JobDetails = () => {
  const { jobId } = useParams();
  const job = jobs.find((item) => item.id === jobId);

  return (
    <div className="job-details-layout">
      <Header />
      <main className="job-detail-page">
        <Link className="job-detail-back" to="/">
          Back to homepage
        </Link>
        {job ? (
          <article className="job-detail-card">
            <span className="job-detail-type">Featured job</span>
            <h1>{job.title}</h1>
            <p className="job-detail-summary">
              {job.company} · {job.location} · {job.type}
            </p>
            <section className="job-detail-apply">
              <h2>How to apply</h2>
              <p>
                Create a job seeker account to continue. Already registered?
                Log in to access your job seeker workspace.
              </p>
              <div className="job-detail-actions">
                <button className="job-detail-create" type="button">
                  Create job seeker account
                </button>
                <button className="job-detail-login" type="button">
                  Log in
                </button>
              </div>
            </section>
          </article>
        ) : (
          <p className="job-detail-not-found">This role could not be found.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default JobDetails;
