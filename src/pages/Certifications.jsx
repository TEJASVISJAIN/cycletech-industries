import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Certifications.css';

function Certifications() {
  return (
    <div className="certifications-page">
      <Header />

      {/* Hero Section */}
      <div className="cert-hero" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAR_oo1mZOK8w8CPHx3vQTXH9M8pLLzQGqA-0o9UPMBJrPSUdFf4R5rFcWGSJq37ubbPFzYGqGtCkdh0M1U5qo7bSfO-Y_sH3AO58Hm3OvXSTR7bFPYx7L5fJgqM7qINGgp7Jy6uWOL9uOh3e2M7OEqT7CzGE7Y7jGp7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q7M7O7q")'}}> 
        <div className="cert-hero-content">
          <h1>Quality Assurance</h1>
          <p>Every component certified for performance, safety, and longevity. Our commitment to excellence is backed by industry-leading certifications and rigorous testing protocols.</p>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="cert-stats-banner">
        <div className="cert-stats-grid">
          <div className="cert-stat">
            <span className="material-symbols-outlined">science</span>
            <div>
              <p className="cert-stat-value">100%</p>
              <p className="cert-stat-label">Load Tested</p>
            </div>
          </div>
          <div className="cert-stat">
            <span className="material-symbols-outlined">verified</span>
            <div>
              <p className="cert-stat-value">&lt;0.01%</p>
              <p className="cert-stat-label">Defect Rate</p>
            </div>
          </div>
          <div className="cert-stat">
            <span className="material-symbols-outlined">shield</span>
            <div>
              <p className="cert-stat-value">12+</p>
              <p className="cert-stat-label">Certifications</p>
            </div>
          </div>
          <div className="cert-stat">
            <span className="material-symbols-outlined">workspace_premium</span>
            <div>
              <p className="cert-stat-value">5 Years</p>
              <p className="cert-stat-label">Warranty</p>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="certifications-grid-section">
        <div className="certifications-container">
          <h2>Our Certifications</h2>
          <p className="certifications-subtitle">Recognized by international standards bodies</p>
          
          <div className="certifications-grid">
            <div className="certification-card">
              <div className="cert-icon iso">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <h3>ISO 9001:2015</h3>
              <p className="cert-org">International Organization for Standardization</p>
              <p className="cert-description">Quality Management Systems certification ensuring consistent product quality and customer satisfaction.</p>
              <div className="cert-details">
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span>Valid Until: Dec 2025</span>
                </div>
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">badge</span>
                  <span>Cert #: ISO-9001-2023-8492</span>
                </div>
              </div>
            </div>

            <div className="certification-card">
              <div className="cert-icon uci">
                <span className="material-symbols-outlined">sports_score</span>
              </div>
              <h3>UCI Approved</h3>
              <p className="cert-org">Union Cycliste Internationale</p>
              <p className="cert-description">Official approval for professional cycling competition use. Meets all performance and safety requirements.</p>
              <div className="cert-details">
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span>Valid Until: Jun 2026</span>
                </div>
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">badge</span>
                  <span>Approval #: UCI-CC-2024-0152</span>
                </div>
              </div>
            </div>

            <div className="certification-card">
              <div className="cert-icon tuv">
                <span className="material-symbols-outlined">engineering</span>
              </div>
              <h3>TÜV Rheinland</h3>
              <p className="cert-org">Technical Inspection Association</p>
              <p className="cert-description">Independent verification of material strength, durability testing, and manufacturing process integrity.</p>
              <div className="cert-details">
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span>Valid Until: Mar 2025</span>
                </div>
                <div className="cert-detail-item">
                  <span className="material-symbols-outlined">badge</span>
                  <span>ID #: TUV-MFG-2023-7841</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QA Process */}
      <div className="qa-process-section">
        <div className="qa-container">
          <h2>Quality Assurance Process</h2>
          <p className="qa-subtitle">Multi-stage verification ensures zero defects</p>
          
          <div className="qa-steps">
            <div className="qa-step">
              <div className="qa-step-number">1</div>
              <div className="qa-step-icon">
                <span className="material-symbols-outlined">playlist_add_check</span>
              </div>
              <h4>Incoming Inspection</h4>
              <p>Raw materials verified for composition and purity</p>
            </div>
            
            <div className="qa-connector"></div>
            
            <div className="qa-step">
              <div className="qa-step-number">2</div>
              <div className="qa-step-icon">
                <span className="material-symbols-outlined">manufacturing</span>
              </div>
              <h4>In-Process Monitoring</h4>
              <p>Real-time quality checks at each production stage</p>
            </div>
            
            <div className="qa-connector"></div>
            
            <div className="qa-step">
              <div className="qa-step-number">3</div>
              <div className="qa-step-icon">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h4>Laboratory Testing</h4>
              <p>Tensile strength, fatigue, and environmental tests</p>
            </div>
            
            <div className="qa-connector"></div>
            
            <div className="qa-step">
              <div className="qa-step-number">4</div>
              <div className="qa-step-icon">
                <span className="material-symbols-outlined">done_all</span>
              </div>
              <h4>Final Approval</h4>
              <p>Only components passing all criteria are shipped</p>
            </div>
          </div>
        </div>
      </div>

      {/* Downloads Section */}
      <div className="downloads-section">
        <div className="downloads-container">
          <h2>Certification Documents</h2>
          <p className="downloads-subtitle">Download official certificates and test reports</p>
          
          <div className="downloads-grid">
            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <div className="download-info">
                <h4>ISO 9001:2015 Certificate</h4>
                <p>PDF • 1.2 MB • Updated Dec 2023</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>

            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <div className="download-info">
                <h4>UCI Approval Documentation</h4>
                <p>PDF • 2.8 MB • Updated Jan 2024</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>

            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <div className="download-info">
                <h4>TÜV Test Report Summary</h4>
                <p>PDF • 3.4 MB • Updated Mar 2023</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>

            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="download-info">
                <h4>Material Safety Data Sheets</h4>
                <p>PDF • 856 KB • Updated Oct 2023</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>

            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="download-info">
                <h4>Environmental Compliance Report</h4>
                <p>PDF • 1.9 MB • Updated Nov 2023</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>

            <a href="#" className="download-card">
              <div className="download-icon">
                <span className="material-symbols-outlined">folder_zip</span>
              </div>
              <div className="download-info">
                <h4>Complete Certification Package</h4>
                <p>ZIP • 12.4 MB • All documents</p>
              </div>
              <span className="material-symbols-outlined download-arrow">download</span>
            </a>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cert-cta">
        <div className="cert-cta-content">
          <h2>Questions About Our Quality Standards?</h2>
          <p>Contact our quality assurance team for detailed information about our testing procedures and certifications.</p>
          <button className="cert-cta-btn">Contact QA Team</button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Certifications;
