import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./EmployerVerifyEmail.css";

const EmployerVerifyEmail = () => {
  const navigate = useNavigate();
  const inputs = useRef([]);

  const focusInput = (index) => {
    inputs.current[index]?.focus();
  };

  const handleChange = (event, index) => {
    const digit = event.target.value.replace(/\D/g, "").slice(-1);
    event.target.value = digit;
    if (digit && index < 5) focusInput(index + 1);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      focusInput(index - 1);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    digits.split("").forEach((digit, index) => {
      if (inputs.current[index]) inputs.current[index].value = digit;
    });
    focusInput(Math.min(digits.length, 5));
  };

  return (
    <div className="employer-verify-layout">
      <header className="employer-verify-header">
        <Link className="employer-verify-logo" to="/">
          MyJobMag
        </Link>
        <span>EMPLOYER ACCOUNT</span>
      </header>

      <main className="employer-verify-page">
        <aside className="employer-verify-intro">
          <h1>Hire on MyJobMag</h1>
          <p>
            Verify your business to publish jobs and show job seekers who
            they're applying to.
          </p>

          <ol className="employer-verify-steps">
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

        <section className="employer-verify-card">
          <p className="employer-verify-step">STEP 2 OF 3</p>
          <h2>Confirm your work email</h2>
          <p className="employer-verify-subtitle">
            Enter the 6-digit code sent to ada@kora.hub*****
          </p>

          <form onSubmit={(event) => {
            event.preventDefault();
            navigate("/create-account/employer/success");
          }}>
            <label>Verification code *</label>
            <div className="employer-verify-code" aria-label="Verification code">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <input
                  key={index}
                  ref={(input) => { inputs.current[index] = input; }}
                  aria-label={`Verification digit ${index + 1}`}
                  inputMode="numeric"
                  maxLength="1"
                  placeholder="*"
                  type="text"
                  onChange={(event) => handleChange(event, index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  onPaste={handlePaste}
                />
              ))}
            </div>

            <button type="submit">Confirm email</button>
          </form>

          <div className="employer-verify-actions">
            <span>Didn't receive the code?</span>
            <Link to="/create-account/employer/verify">Resend code in 00:42</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerVerifyEmail;
