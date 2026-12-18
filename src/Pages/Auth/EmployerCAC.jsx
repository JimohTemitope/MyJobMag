import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerCAC.css";

const EmployerCAC = () => {
  const navigate = useNavigate();

  return (
    <div className="employer-cac-layout">
      <header className="employer-cac-header">
        <Link className="employer-cac-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-cac-page">
        <aside className="employer-cac-intro">
          <h1>Hire on MyJobMag</h1>
          <p>
            Verify your business to publish jobs and show job seekers who
            they're applying to.
          </p>

          <ol className="employer-cac-steps">
            <li className="complete">
              <span>✓</span>
              <strong>Create your account</strong>
            </li>
            <li className="complete">
              <span>✓</span>
              <strong>Confirm your work email</strong>
            </li>
            <li className="active">
              <span>03</span>
              <strong>Submit CAC details</strong>
            </li>
          </ol>
        </aside>

        <section className="employer-cac-card">
          <p className="employer-cac-step">STEP 3 OF 3</p>
          <h2>Verify your company</h2>
          <p className="employer-cac-subtitle">
            Use details from your Corporate Affairs Commission (CAC) certificate.
          </p>

          <div className="employer-cac-confirmed">
            Work email confirmed
          </div>

          <form onSubmit={(event) => {
            event.preventDefault();
            navigate("/create-account/employer/review");
          }}>
            <label htmlFor="cac-company-name">Registered company name *</label>
            <input
              id="cac-company-name"
              defaultValue="Kora Technologies"
            />
            <p className="employer-cac-help">
              Use the legal name exactly as it appears on your certificate.
            </p>

            <label htmlFor="cac-number">CAC registration number *</label>
            <input
              id="cac-number"
              placeholder="Enter your RC or BN number"
            />

            <label htmlFor="cac-certificate">CAC registration certificate *</label>
            <div className="employer-cac-file">
              <span>Choose a clear PDF, JPG or PNG copy.</span>
              <label htmlFor="cac-certificate">Choose file</label>
              <input id="cac-certificate" type="file" accept=".pdf,.jpg,.jpeg,.png" />
            </div>

            <button type="submit">Submit for review</button>
          </form>

          <p className="employer-cac-note">
            Your CAC number and certificate aren't shown on your public company profile.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerCAC;
