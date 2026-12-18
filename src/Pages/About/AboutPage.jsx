import React from "react";
import { Link } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import aboutImage from "../../assets/ABOUT.png";
import ladyImage from "../../assets/Lady.png";
import menImage from "../../assets/men.png";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <>
      <Header />

      <main className="about-detail-page">
        <section className="about-detail-hero">
          <div className="about-detail-hero-copy">
            <span className="about-eyebrow">ABOUT MYJOBMAG</span>
            <h1>Helping people find work and employers find talent</h1>
            <p>
              MyJobMag connects job seekers and employers in Nigeria. We help
              people find roles that fit and give employers a place to share
              openings and review applications.
            </p>
          </div>

          <div className="about-detail-hero-image">
            <img src={aboutImage} alt="People discussing work together" />
          </div>
        </section>

        <section className="about-detail-section about-detail-seekers">
          <article className="about-detail-card about-seekers-card">
            <span className="about-section-label">01 / FOR JOB SEEKERS</span>
            <h2>Find. Apply. Grow.</h2>
            <p className="about-card-intro">
              Whether you&apos;re looking for your first job or ready for a
              change, MyJobMag helps you find opportunities that match your
              skills and goals.
            </p>

            <div className="about-detail-rule" />
            <h3>Find roles that fit</h3>
            <p>Explore openings by role, industry, and location.</p>

            <div className="about-detail-rule" />
            <h3>Apply with confidence</h3>
            <p>
              Use career resources to prepare your CV and get ready for
              interviews.
            </p>
          </article>

          <div className="about-detail-image">
            <img src={ladyImage} alt="Job seeker working on a laptop" />
          </div>
        </section>

        <section className="about-detail-section about-detail-employers">
          <div className="about-detail-image">
            <img src={menImage} alt="Employers meeting in an office" />
          </div>

          <article className="about-detail-card about-employer-card">
            <span className="about-section-label">FOR EMPLOYERS</span>
            <h2>Find the right people for your team</h2>
            <p className="about-card-intro">
              MyJobMag gives employers a place to share open roles, explain what
              they&apos;re looking for, and reach people who want to do that work.
            </p>

            <div className="about-detail-rule" />
            <h3>Reach interested candidates</h3>
            <p>Post a job and give applicants a clear picture of the role.</p>

            <div className="about-detail-rule" />
            <h3>Keep hiring organized</h3>
            <p>
              Review applications and track candidates as you decide who to move
              forward.
            </p>
          </article>
        </section>

        <section className="about-detail-help">
          <div>
            <span className="about-eyebrow">GET IN TOUCH</span>
            <h2>How can we help?</h2>
            <p>
              Have a question about finding a job or hiring on MyJobMag? Get in
              touch with our team.
            </p>
          </div>
          <Link to="/contact">
            Contact Us <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AboutPage;
