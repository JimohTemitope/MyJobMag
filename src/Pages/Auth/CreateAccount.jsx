import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import "./CreateAccount.css";

const CreateAccount = () => {
  const navigate = useNavigate();

  return (
    <div className="create-account-layout">
      <Header />
      <main className="create-account-page">
        <div className="create-account-content">
          <aside className="create-account-sidebar">
            <h1>
              More opportunities.
              <br />
              One account.
            </h1>
            <ul>
              <li>Access thousands<br />of job opportunities</li>
              <li>Save jobs and<br />set alerts</li>
              <li>Track your applications</li>
            </ul>
            <p className="create-account-sidebar-note">
              Keep your job search organised, all in one place.
            </p>
            <div className="create-account-employer-note">
              <p>Not a Jobseeker?</p>
              <Link to="/create-account">Sign up as an employer</Link>
            </div>
          </aside>

          <section className="create-account-choice" aria-labelledby="create-account-title">
            <h2 id="create-account-title">Create Account</h2>
            <p>Join MyJobMag today and unlock more opportunities.</p>
            <div className="create-account-options">
              <button
                className="create-account-jobseeker"
                type="button"
                onClick={() => navigate("/create-account/register")}
              >
                Job Seeker
              </button>
              <span>OR</span>
              <button
                className="create-account-employer"
                type="button"
                onClick={() => navigate("/create-account/employer")}
              >
                Employer
              </button>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreateAccount;
