import Header from '../components/Header';
import Footer from '../components/Footer';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <Header />
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1>
              Engineering Motion.<br/>
              Perfecting Performance.
            </h1>
            <h2>
              Premium bicycle chains and rims manufactured with microscopic 
              precision for the world's leading OEMs.
            </h2>
            <div className="hero-buttons">
              <button className="btn-primary">View Catalog</button>
              <button className="btn-secondary">Our Process</button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-item">
              <p className="stat-number">2M+</p>
              <p className="stat-label">Units Shipped Annually</p>
            </div>
            <div className="stat-item">
              <p className="stat-number">50+</p>
              <p className="stat-label">Global OEM Partners</p>
            </div>
            <div className="stat-item">
              <p className="stat-number">100%</p>
              <p className="stat-label">ISO Quality Tested</p>
            </div>
            <div className="stat-item">
              <p className="stat-number">24/7</p>
              <p className="stat-label">Production Capability</p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="products-section">
          <div className="section-header">
            <h2>Our Product Lines</h2>
            <p>
              Explore our precision-engineered components designed for durability, 
              speed, and reliability under extreme conditions.
            </p>
          </div>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBX6sFLVA64MPKGbaon0ZJxUwUS7FSytEQL7mPqX3aBsiMZ4BqJrDqjHR4g_cRt2vIoFiR6yoZmMBHF7y_RxZ0ApgEyvezAzaUpnytT4C_I7SdTge9mxqwYKY1vpq72W7NjcnxtSasgNQ4OhrCs9rgR03qrG68RknR1Y0OFTpBosYyydtO-HbPjLhwrxhfn7IcDoOFU4E16XqyJ0a2cQaWsmxDw_cargLF95Fy3N2BcZjWlZaGjTpbS8GZ-RMdCvK1uGQS41A6nAvo" 
                  alt="Close up of a golden bicycle chain on a cog" 
                />
                <div className="image-overlay"></div>
                <span className="badge">Best Seller</span>
              </div>
              <div className="product-info">
                <div className="product-title-row">
                  <h3>Precision Chains</h3>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
                <p>
                  High-tensile strength chains engineered for road, mountain, and e-bikes. 
                  Features anti-rust coating and quiet-glide technology.
                </p>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLK1NF_jRbjiqIGjXj54S8c5WRufQ5wFEYzkZH0sygJaaBDMoqEM-ikiXw4c1MyPzsfq09KbmRcC-WyULVCVU3ICJyC_RWbexgSXs6E_4Z7dUWH8abU8i6-NW63fMBuM-H5wy56TiAOb2WZOJ8CnRzW3clqGvpyNcQB-f_MMR1C0C1MrtwIQhFxdQN2_8JAWayExNyv-pfD8G6QR9OKGC1VpfzUldAvjC6suYFlR7T1QiNzP_OJpCTp3wicBmI5Pd5geGmHNJvU_JE" 
                  alt="Sleek black carbon fiber bicycle wheel rim" 
                />
                <div className="image-overlay"></div>
              </div>
              <div className="product-info">
                <div className="product-title-row">
                  <h3>Performance Rims</h3>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
                <p>
                  Aerodynamic aluminum and carbon fiber rims built for stability. 
                  Tubeless-ready designs with reinforced spoke beds.
                </p>
              </div>
            </div>
          </div>
          <div className="view-catalog-btn">
            <button>
              <span>View Full Product Catalog</span>
              <span className="material-symbols-outlined">open_in_new</span>
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="features-container">
            <div className="features-intro">
              <h2>Why Partner With Us?</h2>
              <p>
                We go beyond manufacturing. We act as a strategic partner to bicycle brands, 
                ensuring supply chain resilience and product excellence.
              </p>
              <button className="learn-more-btn">Learn About Our Capabilities</button>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <h3>ISO 9001 Certified</h3>
                <p>
                  Manufacturing processes that strictly adhere to international quality 
                  and safety standards.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="material-symbols-outlined">public</span>
                </div>
                <h3>Global Logistics</h3>
                <p>
                  A robust shipping network ensuring on-time delivery to assembly plants 
                  in Europe, Asia, and the Americas.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="material-symbols-outlined">science</span>
                </div>
                <h3>Custom Alloy Blends</h3>
                <p>
                  Proprietary metal compositions designed for specific weight and 
                  durability requirements.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <span className="material-symbols-outlined">support_agent</span>
                </div>
                <h3>Dedicated Support</h3>
                <p>
                  24/7 engineering support to assist with integration and technical 
                  specifications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2>Ready to elevate your production line?</h2>
            <p>
              Get a custom quote for bulk orders or discuss your specific engineering 
              requirements with our team.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn-primary">Get a Quote</button>
              <button className="cta-btn-secondary">Contact Sales</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
