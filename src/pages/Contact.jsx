import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <Header />

      {/* Hero Section */}
      <div className="contact-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Get in Touch</h1>
          <p>Leading manufacturer of high-performance cycle chains and rims. Reach out for bulk orders, custom specifications, or partnership opportunities.</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="contact-main">
        <div className="contact-container">
          {/* Left Column: Contact Form */}
          <div className="form-section">
            <div className="form-header">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and our team will get back to you within 24 hours.</p>
            </div>
            <form className="contact-form">
              <div className="form-row">
                <label>
                  <p>Full Name</p>
                  <input type="text" placeholder="John Doe" />
                </label>
                <label>
                  <p>Company Name</p>
                  <input type="text" placeholder="Cycle World Ltd." />
                </label>
              </div>
              <div className="form-row">
                <label>
                  <p>Work Email</p>
                  <input type="email" placeholder="john@company.com" />
                </label>
                <label>
                  <p>Phone Number</p>
                  <input type="tel" placeholder="+1 (555) 000-0000" />
                </label>
              </div>
              <label className="full-width">
                <p>Inquiry Type</p>
                <div className="select-wrapper">
                  <select>
                    <option value="" disabled selected>Select a topic</option>
                    <option value="bulk">Bulk Order Inquiry</option>
                    <option value="custom">Custom Specifications</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership Proposal</option>
                  </select>
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </label>
              <label className="full-width">
                <p>Message</p>
                <textarea placeholder="Tell us about your project requirements..."></textarea>
              </label>
              <div className="submit-section">
                <button type="button" className="submit-btn">Send Message</button>
              </div>
            </form>
          </div>

          {/* Right Column: Info Sidebar */}
          <div className="info-sidebar">
            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="info-item">
                <div className="info-icon">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h4>Headquarters</h4>
                  <p>123 Industrial Park Blvd<br/>Manufacturing District, OH 45040</p>
                  <a href="#">Get Directions</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>Mon-Fri from 8am to 6pm EST.</p>
                  <a href="tel:+15550000000">+1 (555) 000-0000</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <h4>Email</h4>
                  <p>For general and sales inquiries.</p>
                  <a href="mailto:sales@cyclemfg.com">sales@cyclemfg.com</a>
                </div>
              </div>
            </div>

            <div className="map-card">
              <div className="map-placeholder"></div>
              <a href="#" className="map-link">Open in Google Maps</a>
            </div>

            <div className="certifications-card">
              <h4>Certified Quality</h4>
              <div className="cert-icons">
                <div className="cert-item">
                  <span className="material-symbols-outlined">verified_user</span>
                  <span>ISO 9001</span>
                </div>
                <div className="cert-item">
                  <span className="material-symbols-outlined">eco</span>
                  <span>ECO CERT</span>
                </div>
                <div className="cert-item">
                  <span className="material-symbols-outlined">factory</span>
                  <span>MFG PRO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="footer-content">
          <div className="footer-logo-section">
            <div className="footer-logo">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4ZM24 8C26.2091 8 28 9.79086 28 12C28 14.2091 26.2091 16 24 16C21.7909 16 20 14.2091 20 12C20 9.79086 21.7909 8 24 8ZM14 24C14 21.7909 15.7909 20 18 20C20.2091 20 22 21.7909 22 24C22 26.2091 20.2091 28 18 28C15.7909 28 14 26.2091 14 24ZM30 24C30 21.7909 31.7909 20 34 20C36.2091 20 38 21.7909 38 24C38 26.2091 36.2091 28 34 28C31.7909 28 30 26.2091 30 24ZM24 32C26.2091 32 28 33.7909 28 36C28 38.2091 26.2091 40 24 40C21.7909 40 20 38.2091 20 36C20 33.7909 21.7909 32 24 32Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
              <span>CycleChain Mfg</span>
            </div>
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
          <div className="footer-copyright">
            © 2024 CycleChain Mfg. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Contact;
