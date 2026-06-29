import useThemeStore from "@/store/theme";
import logo1 from "@/assets/images/logo1.png";
import logo2 from "@/assets/images/logo2.png";
import { Link } from "react-router-dom";

function Footer() {
  const { theme } = useThemeStore();

  return (
    <footer className="site-footer">
      <div className="container footer-top-grid">
        <div className="footer-brand-side">
          <img src={theme === "dark" ? logo1 : logo2} alt="Ovid Logo" className="footer-logo" />

          <p className="footer-mission-txt">
            Stabilizing African supply networks, fueling infrastructural
            delivery, and bridging Ethiopian agricultural boutique exports to
            key global retail hubs.
          </p>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-links-column">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Logistics Portfolio</Link>
          <Link to="/catalog">Materials Catalog</Link>
          <Link to="/contact">RFP Form & Contacts</Link>
        </div>

        <div className="footer-links-column">
          <h4>Primary Services</h4>
          <Link to="/services">Direct Global Procurement</Link>
          <Link to="/services">Sovereign Logistics Allocation</Link>
          <Link to="/services">Market Stabilization Supply</Link>
          <Link to="/catalog">Modular Precast Bathroom Pods</Link>
          <Link to="/catalog">Agricultural & Specialty Coffee Exports</Link>
        </div>

        <div className="footer-links-column">
          <h4>Corporate Access</h4>
          <a
            href="https://www.ovidpropertymanagement.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ovid Property Management
          </a>
          <a
            href="https://cpanel.ovid-tradehouse.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            cPanel Management Portal
          </a>
          <a
            href="https://www.ovid-tradehouse.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official Group Portal
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright-txt">
            &copy; 2026 Ovid Trade House. A Subsidiary of Ovid Holding. All
            Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <span className="divider">|</span>
            <a href="#">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
