import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerCreateAccount.css";

const EmployerCreateAccount = () => {
  const navigate = useNavigate();

  return (
    <div className="employer-create-layout">
      <header className="employer-create-header">
        <Link className="employer-create-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-create-page">
        <aside className="employer-create-intro">
          <h1>Hire on MyJobMag</h1>
          <p>Verify your business to publish jobs and show job seekers who they're applying to.</p>

          <ol className="employer-create-steps">
            <li className="active">
              <span>01</span>
              <strong>Create your account</strong>
            </li>
            <li>
              <span>02</span>
              <strong>Confirm your work email</strong>
            </li>
            <li>
              <span>03</span>
              <strong>Submit CAC details</strong>
            </li>
          </ol>
        </aside>

        <section className="employer-create-card">
          <p className="employer-create-step">STEP 1 OF 3</p>
          <h2>Create an employer account</h2>
          <p className="employer-create-subtitle">
            Start with your company name and work email.
          </p>

          <form onSubmit={(event) => {
            event.preventDefault();
            navigate("/create-account/employer/verify");
          }}>
            <label htmlFor="legal-company-name">Legal company name *</label>
            <input
              id="legal-company-name"
              name="companyName"
              defaultValue="Kora Technologies"
            />

            <div className="employer-create-name-row">
              <div>
                <label htmlFor="employer-full-name">Full name *</label>
                <input
                  id="employer-full-name"
                  name="fullName"
                  defaultValue="Ada Okafor"
                />
              </div>
              <div>
                <label htmlFor="employer-work-email">Work email *</label>
                <input
                  id="employer-work-email"
                  name="workEmail"
                  type="email"
                  defaultValue="ada@kora.hubng"
                />
              </div>
            </div>

            <label htmlFor="employer-password">Password *</label>
            <input
              id="employer-password"
              name="password"
              type="password"
              placeholder="Create a password"
            />
            <p className="employer-create-password-note">
              Use at least 8 characters.
            </p>

            <button type="submit">Create account</button>
          </form>

          <p className="employer-create-signin">
            Already have an account? <Link to="/employer/login">Sign in</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerCreateAccount;
