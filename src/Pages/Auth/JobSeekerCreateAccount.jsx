import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";
import Footer from "../../Components/Footer";
import "./JobSeekerCreateAccount.css";

const JobSeekerCreateAccount = () => {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/create-account/verify");
  };

  return (
    <div className="account-registration-layout">
      <main className="account-registration-page">
        <div className="account-registration-content">
          <aside className="account-registration-sidebar">
            <h1>
              More opportunities.
              <br />
              One account.
            </h1>

            <div className="account-benefits">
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

            <p className="account-sidebar-description">
              Keep your job search organised, all in one place.
            </p>

            <div className="account-sidebar-employer">
              <p>Not a Jobseeker?</p>
              <Link to="/create-account">Sign up as an employer</Link>
            </div>
          </aside>

          <section className="account-registration-form-card">
            <h2>Create Account</h2>
            <p className="account-registration-subtitle">
              Join MyJobMag today and unlock more opportunities.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="full-name">Full Name</label>
              <input
                id="full-name"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
              />

              <label htmlFor="email-address">Email Address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                placeholder="you@example.com"
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
              />

              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
              />

              <button className="account-create-button" type="submit">
                Create Account
              </button>
            </form>

            <p className="account-social-divider">or sign up with</p>
            <div className="account-social-options">
              <button type="button">
                <svg
                  className="account-google-icon"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.797 2.716v2.259h2.909c1.702-1.567 2.684-3.875 2.684-6.615Z"
                  />
                  <path
                    fill="#34A853"
                    d="M9 18c2.43 0 4.468-.806 5.956-2.18l-2.909-2.259c-.806.54-1.835.86-3.047.86-2.344 0-4.328-1.585-5.036-3.71H.956v2.332A9 9 0 0 0 9 18Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.956A9 9 0 0 0 0 9c0 1.452.348 2.827.956 4.042l3.008-2.332Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M9 3.58c1.321 0 2.507.454 3.44 1.345l2.582-2.58A8.652 8.652 0 0 0 9 0 8.997 8.997 0 0 0 .956 4.958l3.008 2.332C4.672 5.163 6.656 3.58 9 3.58Z"
                  />
                </svg>
                Google
              </button>
              <span>OR</span>
              <button type="button">
                <FaLinkedin />
                LinkedIn
              </button>
            </div>

            <p className="account-sign-in">
              Already have an account? <Link to="/create-account">Sign In</Link>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JobSeekerCreateAccount;
