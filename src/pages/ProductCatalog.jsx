import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductCatalog.css';

function ProductCatalog() {
  return (
    <div className="catalog-page">
      <Header />

      {/* Main Content */}
      <main className="catalog-main">
        <div className="catalog-container">
          {/* Header Image */}
          <div className="catalog-hero">
            <div className="catalog-hero-content">
              <h1>Engineered for Performance</h1>
              <p>Explore our premium selection of precision-engineered chains and rims designed for durability and speed.</p>
            </div>
          </div>

          {/* Breadcrumbs */}
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Catalog</span>
          </div>

          <div className="catalog-layout">
            {/* Sidebar Filters */}
            <aside className="filters-sidebar">
              <div className="filters-header">
                <h3>Filters</h3>
                <button>Reset</button>
              </div>
              <div className="filter-groups">
                {/* Product Type Filter */}
                <details className="filter-group" open>
                  <summary>
                    <p>Product Type</p>
                    <span className="material-symbols-outlined">expand_more</span>
                  </summary>
                  <div className="filter-options">
                    <label>
                      <input type="checkbox" defaultChecked />
                      <span>Chains</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Rims</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Sprockets</span>
                    </label>
                  </div>
                </details>

                {/* Material Filter */}
                <details className="filter-group">
                  <summary>
                    <p>Material</p>
                    <span className="material-symbols-outlined">expand_more</span>
                  </summary>
                  <div className="filter-options">
                    <label>
                      <input type="checkbox" />
                      <span>Stainless Steel</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Aluminum Alloy</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Carbon Fiber</span>
                    </label>
                  </div>
                </details>

                {/* Series Filter */}
                <details className="filter-group">
                  <summary>
                    <p>Series</p>
                    <span className="material-symbols-outlined">expand_more</span>
                  </summary>
                  <div className="filter-options">
                    <label>
                      <input type="checkbox" />
                      <span>Pro Performance</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Standard</span>
                    </label>
                    <label>
                      <input type="checkbox" />
                      <span>Heavy Duty</span>
                    </label>
                  </div>
                </details>

                {/* Price Range */}
                <div className="filter-group price-range">
                  <p>Price Range</p>
                  <div className="price-inputs">
                    <input type="number" placeholder="Min" />
                    <span>-</span>
                    <input type="number" placeholder="Max" />
                  </div>
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="products-content">
              <div className="products-header">
                <p>Showing <strong>9</strong> of 42 products</p>
                <div className="sort-section">
                  <span>Sort by:</span>
                  <select>
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest</option>
                  </select>
                </div>
              </div>

              <div className="products-grid">
                {/* Product 1 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3pURwebUElqkx1ySe2J5HydVil6Xs7VMCR9J3JpyLaLl38hUbqd9QzRi3uHUZZv0gaRefFFCaiPMUPHpLVcvHa5DgyK29nHKcfbNvF3GqB5-AdCyUuCqD1ppLX469_lNLlmKonLzQpUZBJqeSnXW2-vyYGKD6cB4kPFA5wUqoDHPMdBOF1zxh1AjUe2snkW9epj-p7P4VKlMysCSQCAr5AdZ1DKXkp8YBOzh1qCv3_U4tuQeCVuvt_AW_2IkcCGAtMj5-dh6SFSwn" alt="Silver bicycle chain" />
                    <span className="badge best-seller">Best Seller</span>
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>X-Series Pro Chain 116L</h3>
                      <span className="price">$45.00</span>
                    </div>
                    <p className="product-description">High-durability stainless steel chain designed for competitive racing.</p>
                    <button className="view-details-btn primary">View Details</button>
                  </div>
                </div>

                {/* Product 2 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe8gQki99vfYJS0UER5vgU6lBiERcTvt-EqNCA6IUwU6wvPD2h5qis4-tkO44paqXH6Ysr_SWTgDBPZFMeVdYYBgLHJcdrWPCL8DZifYPIhV_9Wffgd0XsyswWZSvtT8hUxX_sqCMKvPECquoJKdZmxTcECJyvT2QFU3Q66PPm78homxsVoBah6ZqLeQuvUx8Ob8-DBeN3ABvh16f-TSf4e_vGof4CAgGycvHl3ygpvdqvLO1P-tEvL1XYUYK8_dADPgo7Ro26VeVB" alt="Bicycle wheel rim and tire" />
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>Velocity Rim 700c Alloy</h3>
                      <span className="price">$120.00</span>
                    </div>
                    <p className="product-description">Lightweight aluminum alloy rim with aero profile for road bikes.</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>

                {/* Product 3 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4fqaG9_QS_aOO6n0_XqDZHQVkEGe30ubMRC1frUaKLFy_qHnnpZfK09yv-Jn7H-Ku6hUzrcSc3c67yDpK5tSlFtZhlkn1Byz-QDt7FCB57qGYSfx-wCw4kalLwUXKcz15Od4p3HVd6w1YBVAuHdvbkR5tVVXCG6HJ1ENA8x4mRz6f0_1kxvkGPdLgIsPQ6jb4ScEC-pvjYV_l1YEnUyaVvKEmsojzEWFgg4Xk-eVjnqGwTBVZW69_nz1bPvGWT3d26THnwWbOPaF0" alt="Mechanical gear cogs" />
                    <span className="badge sale">Sale</span>
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>Titanium Cog Set</h3>
                      <div className="price-group">
                        <span className="price">$89.99</span>
                        <span className="old-price">$110.00</span>
                      </div>
                    </div>
                    <p className="product-description">Ultra-lightweight titanium cog set for ultimate performance.</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>

                {/* Product 4 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8iPtUw8QuuLfWicH_IheGJAypzg2jdcJS0UWZq4G21uUjE5d8GRcYScd3SW5tGQ-oHV_iEbmcJHNYW2wGTy9txrtV8cLXcDblbNoTG87JMoWUv5a7GIhlxX7duHktbyIaP5H-CADniYFzFD4KSO-_kY3PtpS7zHzclQJVzPVUMWZ1edNmM6tSJf16YQ4Q7K7SQ5wOzmnpBmPlj7XPVp1mAOvLtRaH7-hWhD1SFIzpIfzPSfwiYSM3Dd738ueMz2YJFLEjOV7jAETs" alt="Clean bicycle chain" />
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>Standard Steel Chain</h3>
                      <span className="price">$25.00</span>
                    </div>
                    <p className="product-description">Reliable everyday chain suitable for most commuter bikes.</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>

                {/* Product 5 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDun-jCuUwfamdWMqUw_kXG5iO6w_07RW3QvlBqf5bRCXSZXhnEVIffKnO58ZxHW3wkobYScQbjKl-kY4z-BXRQd6sEPx6Urw3Jei4DZZOuWnmHtI8b8wFCxq0xoJT8G6kOb1hKTRbXKJaqK6ceFbjPA8jM3f_40Gkw6iZAVcckzmJv7wNIygR7Kp8CCQbO_jg5cG1oy5MLjGgIkbPpY329kNfCkUfjXU9e3TJ3H8f9bYUrlB1wLhsVCHThcVdfClqUR7HRmO6rzD0z" alt="Black bicycle rim" />
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>Mountain Rim 29"</h3>
                      <span className="price">$95.00</span>
                    </div>
                    <p className="product-description">Rugged 29-inch rim built to withstand tough off-road trails.</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>

                {/* Product 6 */}
                <div className="product-card">
                  <div className="product-image">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqvxZvzAJKnx2z9443fprG_Fz8xu2BrlMSr_XTp2slN4Pc1DWBoomudGY5PMeo0jDhBBJXl68QkFv7_aeSAuMj4bpReNO-edmh2kR_yswnCLqqyCrDi4q6xnY0ZVY1f92uitZrDkJBYOhFVHwJhjCGj2utxoDMBEaPyeqicEl0e4BTc8uIq0-chDaObKh7lKqhOxgXeK1M3YiDTVEQf-OJ4xGryekDDpHLysa0vtAwQzYNiLPTM6QkGKxAPMgNvW51dbVLuaxkEaNW" alt="Golden bicycle chain links" />
                    <span className="badge new">New</span>
                  </div>
                  <div className="product-details">
                    <div className="product-title-row">
                      <h3>Gold Link Heavy Duty</h3>
                      <span className="price">$55.00</span>
                    </div>
                    <p className="product-description">Anti-corrosion gold-plated chain for extreme weather conditions.</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>

              {/* Pagination */}
              <div className="pagination">
                <button className="pagination-btn">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="pagination-btn active">1</button>
                <button className="pagination-btn">2</button>
                <button className="pagination-btn">3</button>
                <span className="pagination-dots">...</span>
                <button className="pagination-btn">8</button>
                <button className="pagination-btn">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductCatalog;
