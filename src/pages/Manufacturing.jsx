import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Manufacturing.css';

function Manufacturing() {
  return (
    <div className="manufacturing-page">
      <Header />

      {/* Hero Section */}
      <div className="mfg-hero" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDjdANEQdg9EaWmxIFhRlnCTM3NlTIEPx4vxDJ97zmpLSEMEu98E_6O6nCAdZnDp4zCkbWGEkpTi8XlCOMfyA_L8TZK41UgWB8fStMDlAjwF7bvUvFPYvHaP9JEuLT8QQbPMWjjqXL7MQT7pQ0JJMOKpCCz8o7ZSVPFcLwLQnUFoXCM_8Zcr4MR0OM9fQTuWlQdX0M1F1vEDBMwO7pQgdXNIGNIg93uO2VBl8MKYCIu-1LAv4f42KxWqsq0LbQaBK0BQ_2TH-yj")'}}>
        <div className="mfg-hero-content">
          <h1>Forging Excellence</h1>
          <p>Every link is a testament to precision engineering. Witness the journey from raw steel to high-performance components.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mfg-stats">
        <div className="mfg-stats-container">
          <div className="mfg-stat-card">
            <span className="material-symbols-outlined">fact_check</span>
            <div>
              <p className="stat-number">50+</p>
              <p className="stat-label">Quality Checks Per Unit</p>
            </div>
          </div>
          <div className="mfg-stat-card">
            <span className="material-symbols-outlined">layers</span>
            <div>
              <p className="stat-number">100%</p>
              <p className="stat-label">High-Grade Steel Purity</p>
            </div>
          </div>
          <div className="mfg-stat-card">
            <span className="material-symbols-outlined">timer</span>
            <div>
              <p className="stat-number">48h</p>
              <p className="stat-label">Heat Treatment Cycle</p>
            </div>
          </div>
          <div className="mfg-stat-card">
            <span className="material-symbols-outlined">precision_manufacturing</span>
            <div>
              <p className="stat-number">0.01mm</p>
              <p className="stat-label">Manufacturing Tolerance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Process Timeline */}
      <div className="process-section">
        <div className="process-container">
          <h2>Our Manufacturing Process</h2>
          <p className="process-subtitle">From raw material to finished product, every step is meticulously controlled</p>
          
          <div className="process-grid">
            <div className="process-card">
              <div className="process-number">01</div>
              <div className="process-icon">
                <span className="material-symbols-outlined">r_mobiledata</span>
              </div>
              <h3>Raw Material Selection</h3>
              <p>Premium chromoly steel alloys sourced from certified suppliers. Each batch is tested for composition and purity before acceptance.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">02</div>
              <div className="process-icon">
                <span className="material-symbols-outlined">whatshot</span>
              </div>
              <h3>Precision Forging</h3>
              <p>High-pressure forging at controlled temperatures creates grain structures optimized for strength and fatigue resistance.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">03</div>
              <div className="process-icon">
                <span className="material-symbols-outlined">ac_unit</span>
              </div>
              <h3>Heat Treatment</h3>
              <p>Multi-stage tempering process hardens components while maintaining flexibility. Proprietary cooling curves ensure consistent results.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">04</div>
              <div className="process-icon">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3>Quality Control</h3>
              <p>X-ray inspection, tensile testing, and dimensional verification. Only parts meeting our rigorous standards leave the facility.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Sections */}
      <div className="features-detail-section">
        <div className="features-detail-container">
          {/* Feature 1 */}
          <div className="feature-detail">
            <div className="feature-detail-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_Z9QrE2BO9sX1R-gVCPcrUPP2lHGMTPJfE0QQaIYe46adh1ipMJXe23SPmrwiePYnzAVo_AIwUK2baTYSS0nV6LmNfXk73bt4No7Tz31xRWSUhVpPt_tKYWA3wuOThlncAdkv5QagcLnKH23BUCLTOBYFXIK3-a_ntW4taITF6UIvoQuIJuX594jqCHkA1GVBVibswB-0mvCIjV_7tznjlbhJPvbsV5Ad3pAJC8mWgAUsfmqpVWJlzydFPQyPkPLPt1sh8ZHQL-8g")'}}></div>
            <div className="feature-detail-content">
              <h3>Automated Precision</h3>
              <p>Our state-of-the-art robotic assembly lines maintain tolerances within 0.01mm. Computer vision systems inspect every component in real-time, ensuring zero defects reach production.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="feature-detail reverse">
            <div className="feature-detail-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9prKNKM5YOElx44xzkAVfXE_JSd96ITH9bmVbnJGhgwm3OuXhraR7JLV-rVlE-OpvFTqRkxiVTNFeAjmSoRT_261z7ghpy5vpznmGFXuwFKPSIUKLFRFH98YMATLT0DTEm5Hy5EBvBWgs7XEByWaipwG1nsVnq-YUWdEsJobAVeWPWqVfm0HqcCOsY8RBiYfqRl4o0KVMo4xn-AzoJwYKejCeMACcjAFk5phX5kmEwijH7n-w3DBs3qa-E2DlpOqOwak0gdGLBSQB")'}}></div>
            <div className="feature-detail-content">
              <h3>Proprietary Heat Treatment</h3>
              <p>Our patented thermal processing creates a microstructure that balances hardness with ductility. Components emerge 40% stronger than industry standard while maintaining flexibility.</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="feature-detail">
            <div className="feature-detail-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBVsAYmyPanpDbFH9C7CeI_RXvfXiLif6IVIs2-LCMFGdRl-dVZwyUrguJTdebbJ0WpOseNvHR2XOrXQq0n1pg9Dwpxz9kjRXSbeFQGmAq98qC1Tu7vL-73mC6ioKroMTQUWNDbPBN6NcU4vkOc2avSnmerPt29ULKx1cof1SLTDE1S3rhGjIQSa1RuecVVWJs7CcmC6FDJdj2kZjyPORbVRw85Fq6pvVFgvtXE2g0aGcvnbmKSr_HeX54uFl7ZPxE51aHc2mfMwMWh")'}}></div>
            <div className="feature-detail-content">
              <h3>Rigorous Testing</h3>
              <p>Every batch undergoes destructive and non-destructive testing. X-ray fluorescence, stress cycling, and environmental chamber testing ensure components perform in all conditions.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="gallery-section">
        <div className="gallery-container">
          <h2>Inside Our Facility</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <div className="gallery-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3xK2Wa1T6iTJa0qAo6887L5BazaaiyUeof9TiMEfWDHJEbV0NUn0ctoFgDL7yr9_WtxSkdEZWHlTDmXCcMDZCQ6n5ciM8ecH1DpaPIyPQ7od56TBokDW84QY4jEzBhvVPppSOR6-tqqePgP81ilFn5L_g42n1lNGiAK58DwsuW3MhXFERjErCMjnjtWB7nPb0blR4jEGIaq25IBtTtGn_T4LjvEHnn1PseISzVmEXTV_D6mURYV0GYnQcvnJGj22bdBAIcS3aejY1")'}}></div>
              <div className="gallery-caption">
                <h3>Expert Oversight</h3>
                <p>Human verification at key stages</p>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1O44WaqQkd0MdH48_u0H4dr4JPfwFHnygQL54B6lM49LYrVtQ-yQ-fzVT-U6_K-zsiddT3It1wi-bX8Agixg1hFsBYzHJp2cPA2PG1b53Fe8M9haXe-GTcOUCXXTM4Lp9IfbyltoYbWaApqmNJ18rxLWrMcf6WIFJ1ocbxju5QFgqqYvlBZ-MS77lIkDny_AStkoiHBhP6UnrwHQM8Gkadohk6GMTkZ60vSF2ZZRvM0_xrBLBIrR2upKPJd_966EZQ2-biVW7D4Y4")'}}></div>
              <div className="gallery-caption">
                <h3>Thermal Dynamics</h3>
                <p>Advanced heating processes</p>
              </div>
            </div>
            <div className="gallery-item">
              <div className="gallery-image" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChWGc2cZnPjTNSepBdrULQn1apCdnsELwYJy2YPG8adBdbTKUErBChp6jUOmFotjWQwofBUKupJOAmBCkgB5mmQvoMz4N7cxtkxtXqImHLkp6cD4dCInrscI5-2RXFoa0IRcF5YkhoxU7XtIp9BmIkXn8EoMmX1BbtBYj4hG0nhzP6Ca91eTpJ0CGYd9R-O7p76RjWTfbame5pV4w66GLl0bN4LJXjLIALUoPcYCdu1iDV-CB6CUte5-Fa-3Cpx6a2EKjflqCKsJNc")'}}></div>
              <div className="gallery-caption">
                <h3>Material Inventory</h3>
                <p>Just-in-time logistics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mfg-cta">
        <div className="mfg-cta-content">
          <h2>Tour Our Manufacturing Facility</h2>
          <p>See our process in action. Schedule a virtual or in-person tour of our state-of-the-art production lines.</p>
          <button className="mfg-cta-btn">Schedule a Tour</button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Manufacturing;
