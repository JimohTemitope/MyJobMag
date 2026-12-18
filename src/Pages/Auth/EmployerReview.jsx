import React from "react";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerReview.css";

const EmployerReview = () => {
  return (
    <div className="employer-review-layout">
      <header className="employer-review-header">
        <Link className="employer-review-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-review-page">
        <aside className="employer-review-intro">
          <h1>Hire on MyJobMag</h1>
          <p>
            Verify your business to publish jobs and show job seekers who
            they're applying to.
          </p>

          <ol className="employer-review-steps">
            <li className="complete">
              <span>✓</span>
              <strong>Create your account</strong>
            </li>
            <li className="complete">
              <span>✓</span>
              <strong>Confirm your work email</strong>
            </li>
            <li className="complete">
              <span>✓</span>
              <strong>Submit CAC details</strong>
            </li>
          </ol>
        </aside>

        <section className="employer-review-card">
          <p className="employer-review-eyebrow">COMPANY VERIFICATION</p>
          <h2>Verification in review</h2>
          <p className="employer-review-subtitle">
            We received your company details for Kora Technologies.
          </p>

          <div className="employer-review-pending">
            <h3>Pending verification</h3>
            <p>
              We'll email ada@kora.hubng when the review is complete or if we
              need more information.
            </p>
          </div>

          <div className="employer-review-next">
            <h3>What you can do now</h3>
            <p>
              Set up your company profile or save a draft job. You can publish
              jobs and display your verified badge after approval.
            </p>
          </div>

          <button type="button">Go to employer dashboard</button>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerReview;
