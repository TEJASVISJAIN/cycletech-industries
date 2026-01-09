import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductDetail.css';

function ProductDetail() {
  return (
    <div className="product-detail-page">
      <Header />

      {/* Main Content */}
      <main className="detail-main">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <Link to="/catalog">Products</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <Link to="/catalog">Chains</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <span>Titanium-X Series</span>
        </div>

        {/* Product Hero Grid */}
        <div className="product-hero-grid">
          {/* Left: Gallery */}
          <div className="gallery-section">
            <div className="main-image">
              <div className="image-container" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCaRy-vJSuqQBNoISmJyQmxAVAzC0lYBPt4nHLvFt4MDN6XUuy403_i7ax1hJvj0d5Bi6wWJWhBh3twTVoLxgzP8n6iD6GLvZepY3nfd82PxMm7NFViuPNghL6mAXDTZA5ddj_KhFclE5u0HfGZIUyQjkFXjBG2_ylYF7NqOZ29YJu7k2YMPOCS7uQzQCv1rjTNTFUktQL6RkAUOwXvQapZM9L4sMxFXrPEbGnpUesQblIlp8VE483GPioo0ZRyW1Q1W3dm8Kv5nEOo')"}}></div>
              <button className="zoom-btn">
                <span className="material-symbols-outlined">zoom_in</span>
              </button>
            </div>
            <div className="thumbnails">
              <div className="thumb active" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEhmbz1kIXW9U1mY0VqxuYm48lYXePIBmPbw3jP07ZwXbFsQAPM7FpTTYFKWtXEM8GErH-4NrCC4wj0vKhWWZHar4cwVzfsK8gffa8OsU83XpuzPdkj2zfODvh5sgIQV-IQ-klWw87nuVHO99ckWYr-GzQEaZDhqOZwnpsCI0YC3rpMluVZ1PHuDRJOpk3BMEIm55PF0wSU92YE56MceCC39YtuXnSA4Gl9uFgz-PQqpV44YOITucAou4atyM_vYavPU4ja1Jp3VIb')"}}></div>
              <div className="thumb" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKIVCt2KbDS0JqG5MP7jRKXWO4ZgiWJ0qaV-tF6m82Hf4_qtq7go_d9YzFl89lJofKSt6737HAxWL4hIDOPHz1a7qm1BIv4_E7wua4SZ8jLqilgIfGjBQPvp5To0Xsex8mKofZ-MBuzO45Zwcbe4I27p-2yHwd0usT0LPVMLOqVAc3rmOSl_hVu9qlOcYNZDedp9Ips8v1lhFzFwcBCcBBDtb9VkU-cN2AOy60a2RIX71uNnHY8DSbdj3TlQ8MepJ-t5djfSXACB0E')"}}></div>
              <div className="thumb" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUUSuqKFGb1dCD2cruST5H6nYDYwAdz-0MGb5wzIFWjYzC-Y8CxulWxa5AqJJziB_A8DENMdhVB379PPbiQcwvx4jVMbkdLrIFWCdnRkWmvVAWz0fHCyHorzLjNb2-bednhviXZutTI4Lv3AQtGFQPsY_eSzUC0Ms7UwuCewrSiT1Att_rjB9TfR7WfGD0PXshqO3-5RZR17Uil-RJ6IifUR4FlJ76-fgE3zYnnn05lVWlSXo4QjeaXCcPscgsOoQh3nWlfMrDoU36')"}}></div>
              <div className="thumb" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDnQkqz2vgfkCOomsJaexIxgiwL0Lx3HMW7WZ0OcR7yWLMwEXzAA1LtQpGpQXdjbzwJGT8smAKuPCnc7uRF2O0ievwYuWlXRoUTZUWVAPMTiy-yaLjmw0SaEGm6jBtDW7TsRbZ-OLluY_ufs9svVTK1sPdWFkI5pdjoody4GYcT55YjHX0rb-dkE00qKyhqk6AjJCAAvKkSGnfiPmsX4uD7g74mW-B62DPgTsHZJqtna3DomIarrG-0OB9GM9cjGRrJR4dnINFuWy2K')"}}></div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="product-info-section">
            <div className="badges">
              <span className="badge in-stock">In Stock</span>
              <span className="badge new-arrival">New Arrival</span>
            </div>
            <h1>Titanium-X Cycle Chain - 11 Speed</h1>
            <div className="meta-info">
              <span><span className="material-symbols-outlined">tag</span> Model: TX-11-S</span>
              <span className="divider"></span>
              <span><span className="material-symbols-outlined">qr_code</span> SKU: 883920</span>
            </div>
            <p className="product-description">
              Engineered for high-torque E-bike and MTB applications. The Titanium-X Series features our patented Diamond-Hard coating for 3x longer life than standard steel chains. Optimized chamfered plates ensure quiet, precise shifting even under heavy load.
            </p>
            <div className="specs-grid">
              <div className="spec-card">
                <p className="spec-label">Weight</p>
                <p className="spec-value">243g</p>
              </div>
              <div className="spec-card">
                <p className="spec-label">Links</p>
                <p className="spec-value">116 Links</p>
              </div>
              <div className="spec-card">
                <p className="spec-label">Coating</p>
                <p className="spec-value">Ti-Nitride</p>
              </div>
              <div className="spec-card">
                <p className="spec-label">Speed</p>
                <p className="spec-value">11-Speed</p>
              </div>
            </div>
            <div className="actions">
              <button className="primary-btn">
                Request Quote
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="secondary-btn">
                <span className="material-symbols-outlined">download</span>
                Datasheet
              </button>
            </div>
            <p className="bulk-note">Bulk pricing available for orders over 500 units.</p>
          </div>
        </div>

        {/* Features Section */}
        <section className="features-section">
          <h3 className="section-title">Product Features</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">diamond</span>
              </div>
              <h4>Diamond-Hard Surface</h4>
              <p>Proprietary surface treatment increases hardness by 300%, providing exceptional resistance against wear and stretching.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">design_services</span>
              </div>
              <h4>Double X-Bridge Shape</h4>
              <p>The X-bridge outer plate ensures maximum shifting performance, while the X-SP treatment ensures extreme durability.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">volume_off</span>
              </div>
              <h4>Noise Reduction</h4>
              <p>Chamfered inner and outer plates minimize noise during shifting and pedaling, creating a silent riding experience.</p>
            </div>
          </div>
        </section>

        {/* Specifications & Downloads Grid */}
        <div className="specs-downloads-grid">
          {/* Specifications Table */}
          <div className="specs-table-section">
            <h3 className="section-title">Technical Specifications</h3>
            <div className="specs-table">
              <table>
                <tbody>
                  <tr>
                    <th>Material</th>
                    <td>High Alloy Steel with Ti-Nitride Coating</td>
                  </tr>
                  <tr>
                    <th>Dimensions</th>
                    <td>1/2" x 11/128"</td>
                  </tr>
                  <tr>
                    <th>Pin Length</th>
                    <td>5.65 mm</td>
                  </tr>
                  <tr>
                    <th>Tensile Strength</th>
                    <td>&gt; 1050 kgf</td>
                  </tr>
                  <tr>
                    <th>Compatibility</th>
                    <td>Shimano, SRAM, Campagnolo 11-Speed Systems</td>
                  </tr>
                  <tr>
                    <th>Weight (per 110 links)</th>
                    <td>243 grams</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Downloads */}
          <div className="downloads-section">
            <h3 className="section-title">Downloads & CAD</h3>
            <div className="download-list">
              <div className="download-item">
                <div className="download-icon pdf">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <div className="download-info">
                  <h5>Technical Data Sheet</h5>
                  <p>PDF • 2.4 MB</p>
                </div>
                <span className="material-symbols-outlined">download</span>
              </div>
              <div className="download-item">
                <div className="download-icon cad">
                  <span className="material-symbols-outlined">view_in_ar</span>
                </div>
                <div className="download-info">
                  <h5>3D Model (STEP)</h5>
                  <p>STEP • 14.8 MB</p>
                </div>
                <span className="material-symbols-outlined">download</span>
              </div>
              <div className="download-item">
                <div className="download-icon cert">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <div className="download-info">
                  <h5>ISO 9001 Certification</h5>
                  <p>PDF • 1.1 MB</p>
                </div>
                <span className="material-symbols-outlined">download</span>
              </div>
              <div className="cad-viewer" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwv_0p9L-Et3k2Xtw14CA2lMpmxhaFPaEgbJ0e-6_91I7VPqIITonXbp1p04NkROGque9xMQFRKHZhFLJGlc7NHlirhH458fjdIdc5iGi6pqI79nLHG0rqVYDOurvMzCuiXN5m9a3cvyHbnkPisr48ep6xE_9h1l7lFqu82LMdoLF3lhfCYbgor6Y18BtvJ2rGP0LAo4hn3lnofK9nTnhQpN2ntaLqRe4O3pmsyW3zefUoZQqpEWCQZeAcFKsSp-a9UwBwidbb_qxo')"}}>
                <span className="material-symbols-outlined">3d_rotation</span>
                <div>
                  <h5>View Interactive 3D Model</h5>
                  <p>Click to open WebGL viewer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="related-products">
          <div className="section-header">
            <h3 className="section-title">Compatible Products</h3>
            <Link to="/catalog" className="view-all">
              View All <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="related-grid">
            <div className="related-card">
              <div className="related-image" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmmEjhlRJf_EGos8NZpiYAJ759FO_a0CziPNSGJS-QtxT6KeShmBOJQ4YHVAZrbTOYJN2s8TihkOmtwd4t_YRZde-5ktcrAuTPGSvyq6iHqNTJfTidvIvKHFA2ot2bCVvvjMQI18zbL7kwzJcJo2XD-TjjcRF7AvhjJKuEodpPEDklDipmy0fn3vdLo8Chxvt0R3JcFsRZDbTHxp4P0hpeXTWnxpdrJb3abUgzyNR1OD3JkYHE7QDqW6-sqHdHP51B6N1FOyIjBTmy')"}}></div>
              <div className="related-content">
                <p className="related-category">Rims</p>
                <h4>Carbon-Z 29" Rim</h4>
                <div className="related-link">
                  <span>See Details</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
            </div>
            <div className="related-card">
              <div className="related-image" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS0MRnY8POgCZ9TICp_GdWL8uwWtbjItHtI0EaXjw7lD-mkosBEN-GEhgsYbr7N4OJFytdqHafPp1Utj8lj_fkw7A5VPlJ1kVSb9VI5kpCgoiZJar_2ImldvjMKrcWQ80mozkuJq5MZA3YwYfv2owJdGRa3bcxHo55DF3TnKvgttJW7gJ9AaG25N-0O_5StwOHDW0wjw0aVx1Gsis2iuht3jZvAn1acXJayewQXUdRvao6mirIhXuZ2XwbDLS5wbfT_ZqOjMvfST0n')"}}></div>
              <div className="related-content">
                <p className="related-category">Cassettes</p>
                <h4>11-Speed Cassette Pro</h4>
                <div className="related-link">
                  <span>See Details</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
            </div>
            <div className="related-card">
              <div className="related-image" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA5GBB_fx6PuZKuVPpP0F2RCtTtolnWHo5qIY2zP2Qj_GBjztvFBFK4Vf5nhaBspRL0DlPvUUPS9NvnRHHI9NXSx_oR3zrsQbzkA-pQblNLmN0PEwZw4f5Nc6c3LSKvxYWrEXucBtUXvjfc17LZOJj5UyklfvxzM8Y-Rs768VyKMT2dXHHcK6bSGdTX-7hRKVTQEk2NgQmXqwmo8M1rgghqt6IhI7RqqOENJkyZRg4nJ3epWd6DUoYu_cmrSJmC1bRo51Iq6hM32aeb')"}}></div>
              <div className="related-content">
                <p className="related-category">Maintenance</p>
                <h4>Dry Lube - 100ml</h4>
                <div className="related-link">
                  <span>See Details</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
            </div>
            <div className="related-card">
              <div className="related-image" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUp9-VjRMNkh1j0zZo6kLJOGAUXY0BVdEYroLlVGL-kSlo0D3Af9gLsXNcU_JLWSlKp-RAlVNI1pJizpgUFPefLZoXCtGpryIUlHGEcEmzkJisxBDxKxwa7bYJNvlWCUSWXS_FL3dw4-G8bcbfRbDIMCxoMA9jsH46DW3JkUfCdbo1XEa5s_6xZc4nwKuI3xv3KvmknVLa315Zr7HTxQF5efiIYp10u10_JrdO8fMzV86QjBPj1mu50JHxzMy1kNmiXAfpLNyV8Ux7')"}}></div>
              <div className="related-content">
                <p className="related-category">Accessories</p>
                <h4>Quick-Link Connector</h4>
                <div className="related-link">
                  <span>See Details</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="detail-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fillRule="evenodd"></path>
            </svg>
            <span>CycleTech Manufacturing</span>
          </div>
          <p className="footer-copyright">© 2024 CycleTech. All rights reserved.</p>
          <div className="footer-social">
            <a href="#"><span className="material-symbols-outlined">public</span></a>
            <a href="#"><span className="material-symbols-outlined">mail</span></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ProductDetail;
