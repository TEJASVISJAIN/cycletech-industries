import { Link } from 'react-router-dom';
import Header from '../components/Header';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <Header />

      {/* Hero Section */}
      <div className="about-hero" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDna1i_evgCVz7RftHwM4LsneaS389h5QqxZoHZmcjG8RfMEQv70xSc3EhK5KOTkVGZcrhmtnwxhfoFFgeWj_FeDZlyEDbmh0Mgqb-H-YtnoxNLS1ZKE_Hn1wAr9C8LhEBCZc5BDv4Lgc7v4fbk0HXXmVjLoAIi3VIQUXQsE5R0MTjne9iEqYX6hefw5J3ey2tFVszYAAb3sjb5l5t9KtjhkbBUt-vpmPXa4U-RBAeVs1TNl0RgQTCXfVVh615YLsZr74P5BrX3pvGG")'}}>
        <div className="hero-content">
          <h1>Precision in Motion</h1>
          <p>Engineering the future of cycling since 1985. We forge strength, durability, and performance into every link and rim we produce.</p>
          <div className="hero-buttons">
            <button className="primary-hero-btn">View Our Heritage</button>
            <button className="secondary-hero-btn">Contact Engineering</button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-header">
              <span className="material-symbols-outlined">schedule</span>
              <p>Years in Business</p>
            </div>
            <p className="stat-value">38</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="material-symbols-outlined">precision_manufacturing</span>
              <p>Units Produced</p>
            </div>
            <p className="stat-value">5M+</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="material-symbols-outlined">public</span>
              <p>Global Partners</p>
            </div>
            <p className="stat-value">120</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <span className="material-symbols-outlined">verified</span>
              <p>Patents Held</p>
            </div>
            <p className="stat-value">15</p>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="philosophy-section">
        <div className="philosophy-container">
          <h2 className="section-title">Our Core Philosophy</h2>
          
          {/* Mission */}
          <div className="split-content">
            <div className="content-text">
              <div className="label">
                <span className="line"></span> OUR MISSION
              </div>
              <h3>Driving the Industry Forward</h3>
              <p>We aim to redefine industry standards through metallurgical innovation and uncompromising durability. We believe every link matters, and every rim must withstand the toughest terrains. Our commitment is to provide manufacturers with components that elevate their final product.</p>
              <ul className="feature-list">
                <li><span className="material-symbols-outlined">check_circle</span> Unmatched tensile strength</li>
                <li><span className="material-symbols-outlined">check_circle</span> Precision CNC machining</li>
                <li><span className="material-symbols-outlined">check_circle</span> Rigorous quality assurance</li>
              </ul>
            </div>
            <div className="content-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQbkwU9Q7I8ZSfZJvKy944H07qrBVkjhztzCcDKTVYMVAvtuZwmaCp_ryn5SfdSuwOxKSYgDB4LGy_Yi_kbWPkbyvhEIPv9M1bD3Nr35vSJQMGSFb5P7NUbJtJ_kKBD1vCLz-2wnMiBbh2EnWSZrBxX1aFNAtC0_0aB_rbFJdWSQ_rCebJp4cSGVpOL9pbBkjJ2i_Sgy-1VTN_dh6Vlvpj2UubNfLs4LhWHhwPLzpdjWUZ35OkJC4dLACOJKZcZW-gRcU2oHqKfCQ1")'}}></div>
          </div>

          {/* Values */}
          <div className="split-content reverse">
            <div className="content-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwenrzBRYAt9m6qYhoQqYExs5Gcsb9iNn-QrfTq2P48addCCtLjQ0e7r0oW3CJ4vbt_cb5W2mHrfuCautAqS2URiHyEVeoB-3qzPyenqwGCYTmgBaPxWseh6A53k9GL3NKFfEmWWZCkFQVyC57Ikxaj_8pqmbdAjAVfydXuGZhsQxECKBOCMZvO7a5faNuziwqHmgrf-bAMuRADm9rtHx4BQh1foEEhK9MrFzPM0Z0spiA1kWCyRY5Of1CvpejvCwXI3x52SOeWiDe")'}}></div>
            <div className="content-text">
              <div className="label">
                <span className="line"></span> OUR VALUES
              </div>
              <h3>Engineered for Trust</h3>
              <p>Integrity is forged into our process just like steel. We value transparency with our B2B partners, sustainable manufacturing practices, and a continuous pursuit of perfection.</p>
              <div className="value-items">
                <div className="value-item">
                  <div className="value-icon">
                    <span className="material-symbols-outlined">eco</span>
                  </div>
                  <div>
                    <h4>Sustainability</h4>
                    <p>Recycled materials and energy-efficient forging.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <span className="material-symbols-outlined">handshake</span>
                  </div>
                  <div>
                    <h4>Partnership</h4>
                    <p>Collaborative design processes with client engineering teams.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-section">
        <div className="timeline-container">
          <div className="timeline-header">
            <h2>Our Legacy</h2>
            <p>From a small workshop to a global leader in cycle component manufacturing.</p>
          </div>
          
          <div className="timeline">
            <div className="timeline-line"></div>
            
            <div className="timeline-item">
              <div className="timeline-content left">
                <h3>1985</h3>
                <h4>Foundation</h4>
                <p>CycleTech founded in Turin, focusing initially on high-durability steel alloys.</p>
              </div>
              <div className="timeline-marker flag">
                <span className="material-symbols-outlined">flag</span>
              </div>
              <div className="timeline-content right"></div>
            </div>

            <div className="timeline-item">
              <div className="timeline-content left"></div>
              <div className="timeline-marker dot">
                <div className="dot-inner"></div>
              </div>
              <div className="timeline-content right">
                <h3>1998</h3>
                <h4>Global Expansion</h4>
                <p>Opened our first international distribution center and partnered with major European brands.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-content left">
                <h3>2010</h3>
                <h4>Carbon Innovation</h4>
                <p>Launched the 'AeroLite' carbon rim series, revolutionizing lightweight durability.</p>
              </div>
              <div className="timeline-marker dot">
                <div className="dot-inner"></div>
              </div>
              <div className="timeline-content right"></div>
            </div>

            <div className="timeline-item">
              <div className="timeline-content left"></div>
              <div className="timeline-marker flag">
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <div className="timeline-content right">
                <h3>Today</h3>
                <h4>Industry 4.0</h4>
                <p>Full automation of chain assembly lines and smart quality control integration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manufacturing Section */}
      <div className="manufacturing-section">
        <div className="manufacturing-container">
          <div className="manufacturing-header">
            <div>
              <h2>Manufacturing Excellence</h2>
              <p>State-of-the-Art Facilities</p>
            </div>
            <button className="view-tour">
              View Facility Tour <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          
          <div className="manufacturing-grid">
            <div className="mfg-card" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_Z9QrE2BO9sX1R-gVCPcrUPP2lHGMTPJfE0QQaIYe46adh1ipMJXe23SPmrwiePYnzAVo_AIwUK2baTYSS0nV6LmNfXk73bt4No7Tz31xRWSUhVpPt_tKYWA3wuOThlncAdkv5QagcLnKH23BUCLTOBYFXIK3-a_ntW4taITF6UIvoQuIJuX594jqCHkA1GVBVibswB-0mvCIjV_7tznjlbhJPvbsV5Ad3pAJC8mWgAUsfmqpVWJlzydFPQyPkPLPt1sh8ZHQL-8g")'}}>
              <div className="mfg-overlay">
                <h3>Automated Assembly</h3>
                <p>Precision robotics ensure 0.01mm tolerance on every link.</p>
              </div>
            </div>
            <div className="mfg-card" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9prKNKM5YOElx44xzkAVfXE_JSd96ITH9bmVbnJGhgwm3OuXhraR7JLV-rVlE-OpvFTqRkxiVTNFeAjmSoRT_261z7ghpy5vpznmGFXuwFKPSIUKLFRFH98YMATLT0DTEm5Hy5EBvBWgs7XEByWaipwG1nsVnq-YUWdEsJobAVeWPWqVfm0HqcCOsY8RBiYfqRl4o0KVMo4xn-AzoJwYKejCeMACcjAFk5phX5kmEwijH7n-w3DBs3qa-E2DlpOqOwak0gdGLBSQB")'}}>
              <div className="mfg-overlay">
                <h3>Heat Treatment</h3>
                <p>Proprietary cooling processes for maximum alloy hardness.</p>
              </div>
            </div>
            <div className="mfg-card" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBVsAYmyPanpDbFH9C7CeI_RXvfXiLif6IVIs2-LCMFGdRl-dVZwyUrguJTdebbJ0WpOseNvHR2XOrXQq0n1pg9Dwpxz9kjRXSbeFQGmAq98qC1Tu7vL-73mC6ioKroMTQUWNDbPBN6NcU4vkOc2avSnmerPt29ULKx1cof1SLTDE1S3rhGjIQSa1RuecVVWJs7CcmC6FDJdj2kZjyPORbVRw85Fq6pvVFgvtXE2g0aGcvnbmKSr_HeX54uFl7ZPxE51aHc2mfMwMWh")'}}>
              <div className="mfg-overlay">
                <h3>Quality Control</h3>
                <p>X-ray scanning and stress testing for every batch.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <div className="team-container">
          <h2>Meet the Experts</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3kJJoQVrVjkrXFjPmYLAMBkPy1arBJaBFH4V_y-RbTugiFN8KVjZri_6HW0NHDmaGnU0zJ9pZZqaHZ-jPR0UiNwQ_-WUzRMgM0HggiG4AdEqIkO43sxXxq908cLO2i3X-nyNkS4gHw4IawFu4ZzoC9CoFb673Y9MtqpwVL-_W-rtUTmOkME_lafASDW9Gt_skbtcQfp23CVPkoJAIRlsL2-l91AIpc_HqSB3FmN_0HkmNWAIn0vfqFSke5qi4n41Ih-8bAq5sDjw0")'}}></div>
              <div className="team-info">
                <h3>Sarah Jenkins</h3>
                <p className="team-role">CEO</p>
                <p className="team-bio">20+ years in automotive and cycling manufacturing.</p>
                <a href="#" className="team-link">
                  <span className="material-symbols-outlined">link</span> LinkedIn
                </a>
              </div>
            </div>
            <div className="team-card">
              <div className="team-photo" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQE-SXPPsKPhGFdTinJg-T7SXtnckVskw4Er_k5eBILEuEQGL7QTl9xEXUJa47Bu7AxamEr7czAyDIr22iWQBOzqSA8pkfEH5PCNYDY0s_qOueBEwEk66ZLikEHugmVYTP1Kug9HhV0fUZ4o1q20lvoVAJVuFTpXjhGOPObucGOiM4ER8z8_uLC_JQARnmHAJU6PPcq0QyBtP3hdMmRXrIIAQh6L9umJmv_PaVagUgu0bMZUNSDmwyrF_VIFu8QS9OrI1e_MAPCBp5")'}}></div>
              <div className="team-info">
                <h3>David Chen</h3>
                <p className="team-role">Head of Engineering</p>
                <p className="team-bio">PhD in Metallurgy, patent holder for AeroLite rims.</p>
                <a href="#" className="team-link">
                  <span className="material-symbols-outlined">link</span> LinkedIn
                </a>
              </div>
            </div>
            <div className="team-card">
              <div className="team-photo" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-ye0tPJvK1HYoBpPPzaQ2g96mpEuBFKazi7dNrnkM_4nVavkqmzCwu-HcuWT6buLE5cfFEuYzmruJw_5TNc8sacOZKlKXnO0NmBXU4MLnqLUjrYMZJhm_VSRpuB-hJg78UeFvpoqJ0W6__eZxoDICm3t-aJJugJxiDSRiu_1esQlHGzeG8Ew6hb30CBBbH6gR_MIy0G8_rREG8bBy_CTyaW-DTpbsQHjZkzLnjhJAAFjrFXTv5eiUCemdG3Nd6f5KqDEL9O22c9E6")'}}></div>
              <div className="team-info">
                <h3>Elena Rodriguez</h3>
                <p className="team-role">Operations Director</p>
                <p className="team-bio">Expert in lean manufacturing and supply chain logistics.</p>
                <a href="#" className="team-link">
                  <span className="material-symbols-outlined">link</span> LinkedIn
                </a>
              </div>
            </div>
            <div className="team-card">
              <div className="team-photo" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDmzzTIvhUIQ6Ckgi2l3EfUEUmhHwFIlqlaSdxghWWULRWGThwJnTUaoAJQURotFkg04rt-CX9FPKoGQ_AX6UzwKl5JpX5WWDLrpux9203FGKn-17EveGzveysDH_JBsOY_SLNSPmmL-GzCe0tuOw2UvpPybJ2OOD465C59cF2cR2sAndcqt1ofRNREHanelXyt48fXo_bXLMysP668kXLFxlZCnGJ_W1QnXeU9nVCuQg5G_tA6YCdBU7lL0l4_lGakAvrSNfWlm8w5")'}}></div>
              <div className="team-info">
                <h3>Marcus Thorne</h3>
                <p className="team-role">Quality Lead</p>
                <p className="team-bio">Dedicated to ensuring zero-defect production cycles.</p>
                <a href="#" className="team-link">
                  <span className="material-symbols-outlined">link</span> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="certifications-section">
        <div className="certifications-container">
          <p className="cert-label">CERTIFIED BY INDUSTRY LEADERS</p>
          <div className="cert-badges">
            <div className="cert-badge">
              <span className="material-symbols-outlined">verified_user</span>
              <span>ISO 9001</span>
            </div>
            <div className="cert-badge">
              <span className="material-symbols-outlined">shield</span>
              <span>ANSI/B92</span>
            </div>
            <div className="cert-badge">
              <span className="material-symbols-outlined">eco</span>
              <span>ISO 14001</span>
            </div>
            <div className="cert-badge">
              <span className="material-symbols-outlined">workspace_premium</span>
              <span>TUV Rheinland</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="cta-content">
          <h2>Ready to elevate your product line?</h2>
          <p>Partner with CycleTech Industries for components that define performance. Request our latest B2B catalogue or speak to our engineering team.</p>
          <div className="cta-buttons">
            <button className="cta-primary">Request Catalogue</button>
            <button className="cta-secondary">Contact Us</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="about-footer">
        <div className="footer-container">
          <p className="footer-copyright">© 2023 CycleTech Industries. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
