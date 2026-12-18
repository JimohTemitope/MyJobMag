import React from "react";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerLogin.css";

const EmployerLogin = () => {
  return (
    <div className="employer-login-layout">
      <header className="employer-login-header">
        <Link className="employer-login-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-login-page">
        <aside className="employer-login-intro">
          <h1>Hire on MyJobMag</h1>
          <p>
            Verify your business to publish jobs and show job seekers who
            they're applying to.
          </p>

          <ol className="employer-login-steps">
            <li><span>01</span><strong>Create your account</strong></li>
            <li><span>02</span><strong>Confirm your work email</strong></li>
            <li><span>03</span><strong>Submit CAC details</strong></li>
          </ol>
        </aside>

        <section className="employer-login-card">
          <p className="employer-login-eyebrow">EMPLOYER ACCESS</p>
          <h2>Sign in as an employer</h2>
          <p className="employer-login-subtitle">
            Use the work email you registered with.
          </p>

          <form>
            <label htmlFor="employer-login-email">Work email *</label>
            <input
              id="employer-login-email"
              type="email"
              defaultValue="ada@kora.hubng"
            />

            <label htmlFor="employer-login-password">Password *</label>
            <input
              id="employer-login-password"
              type="password"
              placeholder="Enter your password"
            />

            <Link className="employer-login-forgot" to="/create-account">
              Forgot password?
            </Link>
            <button type="submit">Sign in</button>
          </form>

          <p className="employer-login-create">
            New to MyJobMag? <Link to="/create-account/employer">Create an employer account</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerLogin;
