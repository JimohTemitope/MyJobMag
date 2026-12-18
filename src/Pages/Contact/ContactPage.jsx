import React, { useState } from "react";
import { FaFacebook, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import "./ContactPage.css";

const ContactPage = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <div className="contact-page-layout">
      <Header />
      <main className="contact-page">
        <section className="contact-heading">
          <div className="contact-heading-inner">
            <div className="contact-heading-title">
              <span>MYJOBMAG SUPPORT</span>
              <h1>Contact Us</h1>
            </div>
            <p>
              Have a question about finding work or hiring on
              <br />
              MyJobMag? Send us a message or reach us directly.
            </p>
          </div>
        </section>

        <section className="contact-content">
          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();
              setShowSuccess(true);
            }}
          >
            <h2>Send us a message</h2>
            <p>Tell us what you need help with and how to reach you.</p>

            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" placeholder="Enter your name" />

            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Enter your message here"
            />

            <button type="submit">Send</button>
          </form>

          <aside className="contact-direct">
            <h2>Reach us directly</h2>
            <div className="contact-direct-details">
              <div>
                <strong>Email</strong>
                <a href="mailto:support@myjobmag.com">support@myjobmag.com</a>
              </div>
              <div>
                <strong>Phone</strong>
                <a href="tel:+2347001234567">0700 123 4567</a>
              </div>
            </div>
            <div className="contact-social">
              <h3>Follow Us</h3>
              <div>
                <FaLinkedin aria-label="LinkedIn" />
                <FaXTwitter aria-label="X" />
                <FaFacebook aria-label="Facebook" />
                <FaYoutube aria-label="YouTube" />
              </div>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
      {showSuccess && (
        <div
          className="email-success-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowSuccess(false);
            }
          }}
        >
          <div
            className="email-success-modal"
            role="status"
            aria-live="polite"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="email-success-icon">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 12.5l4.2 4.2L19.5 6.5" />
              </svg>
            </div>
            <p>Email sent successfully</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactPage;
