import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerVerificationSuccess.css";

const EmployerVerificationSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="employer-success-layout">
      <header className="employer-success-header">
        <Link className="employer-success-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-success-page">
        <aside className="employer-success-intro">
          <h1>Hire on MyJobMag</h1>
          <p>
            Verify your business to publish jobs and show job seekers who
            they're applying to.
          </p>

          <ol className="employer-success-steps">
            <li className="complete">
              <span>✓</span>
              <strong>Create your account</strong>
            </li>
            <li className="active">
              <span>02</span>
              <strong>Confirm your work email</strong>
            </li>
            <li>
              <span>03</span>
              <strong>Submit CAC details</strong>
            </li>
          </ol>
        </aside>

        <section className="employer-success-card">
          <p className="employer-success-step">STEP 2 OF 3</p>
          <div className="employer-success-icon" aria-hidden="true">
            <svg viewBox="0 0 52 52">
              <path d="M14 27.5 23 36 39 18" />
            </svg>
          </div>
          <h2>Verification Successful!</h2>
          <p className="employer-success-message">
            Your work email has been verified. Continue to Step 3 to finish
            setting up your employer account.
          </p>
          <button
            type="button"
            onClick={() => navigate("/create-account/employer/cac")}
          >
            Continue to Step 3
          </button>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerVerificationSuccess;
