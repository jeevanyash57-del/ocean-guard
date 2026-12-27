import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Fish } from "lucide-react";
import "./OceanGuardFooter.css";

function OceanGuardFooter() {
  return (
    <footer className="og-footer">

      <section className="og-footer-cta">
        <span className="og-footer-eyebrow">
          OUR OCEAN. OUR RESPONSIBILITY.
        </span>

        <h2>Together, We Can Protect Our Blue Planet.</h2>

        <p>
          Small actions today can create a healthier ocean tomorrow.
        </p>

        <Link
          to="/conservation/take-action"
          className="og-footer-button"
        >
          Report an Issue
          <ArrowUpRight size={18} />
        </Link>
      </section>

      <div className="og-footer-grid">

        <div className="og-footer-brand">
          <Link to="/" className="og-footer-logo">
            <img src="/oceanguard-logo.svg" alt="" />
            <div>
              <h2>OceanGuard</h2>
              <span>PROTECT OUR BLUE PLANET</span>
            </div>
          </Link>

          <p>
            Dedicated to marine conservation, ocean awareness
            and community-driven environmental protection.
          </p>
        </div>

        <div className="og-footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/explore/marine-life">Marine Biodiversity</Link>
          <Link to="/explore/threats">Ocean Threats</Link>
          <Link to="/research">Research & Innovation</Link>
        </div>

        <div className="og-footer-column">
          <h3>Conservation</h3>
          <Link to="/conservation/marine-protection">
            Marine Protection
          </Link>
          <Link to="/conservation/ocean-initiatives">
            Ocean Initiatives
          </Link>
          <Link to="/conservation/take-action">
            Report an Issue
          </Link>
          <Link to="/conservation/community-reports">
            Community Reports
          </Link>
        </div>

        <div className="og-footer-mission">
          <h3>Our Mission</h3>

          <div className="og-mission-content">
            <a
              className="og-sdg-badge"
              href="https://sdgs.un.org/goals/goal14"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="United Nations Sustainable Development Goal 14"
            >
              <strong>14</strong>
              <Fish size={32} />
              <span>LIFE BELOW<br />WATER</span>
            </a>

            <div>
              <h4>Life Below Water</h4>
              <p>
                Supporting the United Nations Sustainable
                Development Goal 14.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="og-footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} OceanGuard.
          All rights reserved.
        </span>

        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          Back to Top <ArrowUp size={17} />
        </button>
      </div>

      <div className="og-footer-signature">
        ONE PLANET. ONE OCEAN. ONE FUTURE.
      </div>

    </footer>
  );
}

export default OceanGuardFooter;

