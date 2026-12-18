import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import "./VerifyEmail.css";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const codeInputs = useRef([]);

  const focusCodeInput = (index) => {
    codeInputs.current[index]?.focus();
  };

  const handleCodeChange = (event, index) => {
    const digit = event.target.value.replace(/\D/g, "").slice(-1);
    event.target.value = digit;

    if (digit && index < 5) {
      focusCodeInput(index + 1);
    }
  };

  const handleCodeKeyDown = (event, index) => {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      focusCodeInput(index - 1);
    }
  };

  const handleCodePaste = (event) => {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);

    digits.split("").forEach((digit, index) => {
      if (codeInputs.current[index]) {
        codeInputs.current[index].value = digit;
      }
    });

    focusCodeInput(Math.min(digits.length, 5));
  };

  return (
    <div className="verify-email-layout">
      <main className="verify-email-page">
        <div className="verify-email-content">
          <aside className="verify-email-sidebar">
            <h1>
              More opportunities.
              <br />
              One account.
            </h1>

            <div className="verify-email-benefits">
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

            <p className="verify-email-sidebar-description">
              Keep your job search organised, all in one place.
            </p>
          </aside>

          <section className="verify-email-card">
            <h2>Verify your email</h2>
            <p className="verify-email-description">
              We've sent a 6 digit code to bertilla@*******edu.ng
            </p>

            <div className="verify-email-code" aria-label="Verification code">
              {[0, 1, 2, 3, 4, 5].map((digit) => (
                <input
                  key={digit}
                  ref={(input) => {
                    codeInputs.current[digit] = input;
                  }}
                  aria-label={`Verification digit ${digit + 1}`}
                  inputMode="numeric"
                  maxLength="1"
                  placeholder="*"
                  type="text"
                  onChange={(event) => handleCodeChange(event, digit)}
                  onKeyDown={(event) => handleCodeKeyDown(event, digit)}
                  onPaste={handleCodePaste}
                />
              ))}
            </div>

            <button
              className="verify-email-create-button"
              type="button"
              onClick={() => navigate("/create-account/success")}
            >
              Create Account
            </button>

            <div className="verify-email-actions">
              <span>Didn't receive the code?</span>
              <Link to="/create-account/verify">Resend code in 00:42</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VerifyEmail;