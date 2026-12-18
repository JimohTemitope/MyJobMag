import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./VerificationSucess.css";

const VerificationSucess = () => {
  const navigate = useNavigate();

  return (
    <div className="verification-success-layout">
      <main className="verification-success-page">
        <div className="verification-success-content">
          <aside className="verification-success-sidebar">
            <h1>
              More opportunities.
              <br />
              One account.
            </h1>

            <div className="verification-success-benefits">
              <h2>
                Access thousands
                <br />
                of job opportunities
              </h2>
              <h2>
                Save jobs and
                <br />
                set alerts
              </h2>
              <h2>Track your applications</h2>
            </div>

            <p className="verification-success-sidebar-description">
              Keep your job search organised, all in one place.
            </p>
          </aside>

          <section className="verification-success-card">
            <div className="verification-success-icon" aria-hidden="true">
              <span className="verification-success-burst verification-success-burst-1" />
              <span className="verification-success-burst verification-success-burst-2" />
              <span className="verification-success-burst verification-success-burst-3" />
              <span className="verification-success-burst verification-success-burst-4" />
              <span className="verification-success-burst verification-success-burst-5" />
              <span className="verification-success-burst verification-success-burst-6" />
              <div className="verification-success-circle">
                <svg viewBox="0 0 52 52">
                  <path d="M14 27.5 23 36 39 18" />
                </svg>
              </div>
            </div>
            <h2>Verification Successful!</h2>
            <p>Your email has been verified successfully.</p>
            <button type="button" onClick={() => navigate("/")}>
              Welcome to MyJobMag
            </button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VerificationSucess;