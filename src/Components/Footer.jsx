import { Link } from "react-router-dom";
import "./CSS/Footer.css";
import { FaLinkedin, FaXTwitter, FaFacebook, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="auth-footer" id="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-brand-name">
            MyJobMag
          </Link>
          <p>Find. Apply. Grow.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/create-account">Find Jobs</Link>
          <Link to="/create-account">Career Resources</Link>
          <Link to="/create-account">Companies</Link>
        </div>

        <div className="footer-links">
          <h4>About Us</h4>
          <Link to="/#about-us-heading">About MyJobMag</Link>
          <Link to="/create-account">Privacy Policy</Link>
          <Link to="/create-account">Terms &amp; Conditions</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h4>Employer</h4>
          <Link to="/create-account">My Jobs</Link>
          <Link to="/create-account">Applicants</Link>
          <Link to="/create-account">Profile</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-social">
          <h4>Stay Connected</h4>
          <div className="social-icons" aria-label="Social media">
            <FaLinkedin className="icon1" />
            <FaXTwitter className="icon2" />
            <FaFacebook className="icon3" />
            <FaYoutube className="icon4" />
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>Subscribe to our Newsletter</h4>
          <div className="newsletter-input">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span></span>
        <p>© 2026 MYJOBMAG. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
