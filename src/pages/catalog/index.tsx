import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Footer } from "@/pages/home/sections";
import { useInteractivity } from "@/hooks/useInteractivity";

type TabId = 0 | 1 | 2 | 3;

const tabs = [
  { id: 0 as TabId, label: "Construction Systems", icon: "fa-helmet-safety" },
  { id: 1 as TabId, label: "Finishing & Fixtures", icon: "fa-couch" },
  { id: 2 as TabId, label: "Precast Modular Pods", icon: "fa-cubes" },
  { id: 3 as TabId, label: "International Agro-Export", icon: "fa-mug-hot" },
];

function CatalogPage() {
  useInteractivity();
  const [activeTab, setActiveTab] = useState<TabId>(0);

  return (
    <div className="body">
      <Navbar />

      {/* Hero Banner */}
      <section className="page-hero-banner">
        <div className="page-hero-bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400&auto=format&fit=crop')",
        }}></div>
        <div className="container page-hero-content">
          <span className="section-badge badge-light">Enterprise Inventory</span>
          <h1 className="page-hero-title">
            Materials, Commodities &amp; Portfolio
          </h1>
          <p className="page-hero-subtitle">
            A comprehensive catalog of construction systems, premium finishes, modular precast technology, and specialty agricultural exports.
          </p>
        </div>
      </section>

      {/* Portfolio Tabs Section */}
      <section className="portfolio-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge" id="portfolio-badge-label">Enterprise Inventory</span>
            <h2 className="section-title" id="portfolio-title-text">
              Materials, Commodities &amp; Portfolio
            </h2>
            <div className="title-underline" id="portfolio-underline-element"></div>
          </div>

          {/* Tab Buttons — controlled by React state */}
          <div className="portfolio-tab-container">
            <div className="portfolio-tabs-wrapper">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`portfolio-tab-btn${activeTab === tab.id ? " active" : ""}${tab.id === 3 ? " tab-agro-btn" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={`fa-solid ${tab.icon}`}></i> {tab.label}
                </button>
              ))}
            </div>

            <div className="portfolio-panels-container">
              {/* Tab 0 Panel: Construction Systems */}
              <div className={`portfolio-panel${activeTab === 0 ? " active" : ""}`} id="port-panel-0">
                <div className="catalog-grid">
                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-layer-group"></i>
                    </div>
                    <h4>Kumkang Aluminum Formwork Systems</h4>
                    <p>
                      The global gold standard for rapid, monolithic high-rise
                      concrete molding. Sourced directly to maximize structural
                      accuracy, shrink cycle durations, and eliminate framing
                      waste on mega-scale urban initiatives.
                    </p>
                    <span className="catalog-tag">Global Gold Standard</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-trowel-bricks"></i>
                    </div>
                    <h4>Structural Infrastructure Materials</h4>
                    <p>
                      High-yield deformed rebar, structural steel beams, RHS
                      sections, angle iron, corrugated sheets, coils, and advanced
                      construction chemicals.
                    </p>
                    <span className="catalog-tag">Heavy Infrastructure</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-circle-nodes"></i>
                    </div>
                    <h4>Civil &amp; Utility Pipe Networks</h4>
                    <p>
                      Premium-tier High-Density Polyethylene (HDPE) fittings and
                      conduits, unplasticized PVC (UPVC) lines, and Polypropylene
                      Random Copolymer (PPR) pipes featuring fully integrated
                      thermal fusion fittings.
                    </p>
                    <span className="catalog-tag">Fluid Utility</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-plug"></i>
                    </div>
                    <h4>Electrical, Power &amp; Safety Grid Assets</h4>
                    <p>
                      Sockets, high-amperage switches, data links, insulated
                      copper electrical wiring, distribution boards, backup power
                      generators, high-capacity water pumps, industrial GRP water
                      tankers, and smart TV networks.
                    </p>
                    <span className="catalog-tag">Power &amp; Utilities</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-bell-exclamation"></i>
                    </div>
                    <h4>Life-Safety Infrastructure Systems</h4>
                    <p>
                      Turnkey deployment of fire pumps, centralized fire alarm
                      arrays, commercial fire extinguishers, and commercial
                      surveillance (CCTV) loops.
                    </p>
                    <span className="catalog-tag">Life Safety</span>
                  </div>
                </div>
              </div>

              {/* Tab 1 Panel: Finishing & Fixtures */}
              <div className={`portfolio-panel${activeTab === 1 ? " active" : ""}`} id="port-panel-1">
                <div className="catalog-grid">
                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-border-all"></i>
                    </div>
                    <h4>Surface Aesthetics</h4>
                    <p>
                      Sourcing large-format vitrified porcelain slabs, premium
                      parquet flooring, stone-composite Stone Plastic Composite
                      (SPC) floor tiling, heavy-duty commercial ceramics, marble,
                      and Terrazzo tile variations.
                    </p>
                    <span className="catalog-tag">Luxury Surfaces</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-toilet"></i>
                    </div>
                    <h4>Premium Sanitary Ware</h4>
                    <p>
                      Architecturally advanced eco-flush toilet designs, ceramic
                      vanity washbasins, corporate hardware, and complete bathroom
                      accessories built to premium hospitality and luxury
                      commercial standards.
                    </p>
                    <span className="catalog-tag">Hospitality Standard</span>
                  </div>

                  <div className="catalog-card">
                    <div className="catalog-card-icon">
                      <i className="fa-solid fa-elevator"></i>
                    </div>
                    <h4>Integrated Building Technologies</h4>
                    <p>
                      Specialized K-Span structural coils engineered alongside
                      curve-forming machinery, high-speed elevator systems,
                      heavy-duty exterior lighting poles, gypsum boards, and
                      insulated roofing tile systems.
                    </p>
                    <span className="catalog-tag">Advanced Technology</span>
                  </div>
                </div>
              </div>

              {/* Tab 2 Panel: Precast Modular Pods */}
              <div className={`portfolio-panel${activeTab === 2 ? " active" : ""}`} id="port-panel-2">
                <div className="pods-focus-card">
                  <div className="pods-visual">
                    <div className="visual-placeholder">
                      <i className="fa-solid fa-box-archive"></i>
                    </div>
                  </div>

                  <div className="pods-details">
                    <span className="pods-accent-badge">
                      <i className="fa-solid fa-industry"></i> Modern Method of Construction (MMC)
                    </span>

                    <h3>
                      Modular Efficiency.
                      <br />
                      Factory-Controlled Perfection.
                    </h3>

                    <p className="pods-intro">
                      Structurally self-supporting, off-site manufactured precast
                      concrete structural bathroom modules designed for rapid
                      drop-in integration on high-rise residential layouts.
                    </p>

                    <div className="pods-features-grid">
                      <div className="pod-feat">
                        <h5>
                          <i className="fa-solid fa-circle-check"></i> Factory Tolerances
                        </h5>
                        <p>
                          Each precast unit arrives fully outfitted including
                          porcelain wall matrices, anti-slip floor grids, and
                          utility conduits.
                        </p>
                      </div>

                      <div className="pod-feat">
                        <h5>
                          <i className="fa-solid fa-bolt"></i> Compresses Timelines
                        </h5>
                        <p>
                          Drastically compresses on-site interior fit-out
                          schedules and completely eliminates concurrent trades
                          friction.
                        </p>
                      </div>

                      <div className="pod-feat">
                        <h5>
                          <i className="fa-solid fa-droplet"></i> Flawless Waterproofing
                        </h5>
                        <p>
                          Every single unit undergoes pressurized, multi-stage
                          water containment testing before leaving the factory
                          site.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tab 3 Panel: Agro-Export */}
              <div className={`portfolio-panel${activeTab === 3 ? " active" : ""}`} id="port-panel-3">
                <div className="export-banner">
                  <div className="export-banner-overlay"></div>
                  <div className="export-banner-text">
                    <span className="gold-badge">
                      <i className="fa-solid fa-crown"></i> Ultra-Premium Commodities
                    </span>
                    <h3>Ethiopian Agriculture Sourced for Global Markets</h3>
                    <p>
                      Injecting rare agricultural outputs and exceptional
                      specialty coffees into elite international retail shelves
                      and cafes.
                    </p>
                  </div>
                </div>

                <div className="catalog-grid agro-grid">
                  <div className="catalog-card gold-border">
                    <div className="catalog-card-icon gold-text">
                      <i className="fa-solid fa-mug-hot"></i>
                    </div>
                    <h4 className="gold-hover-text">Ovid Specialty Coffee Beans</h4>
                    <p>
                      Single-origin green and specialty roasted coffee bean
                      selections sourced across legendary regional origins
                      (Yirgacheffe, Sidamo, Guji, Harrar).
                    </p>
                    <span className="catalog-tag gold-bg">Single-Origin Premium</span>
                  </div>

                  <div className="catalog-card gold-border">
                    <div className="catalog-card-icon gold-text">
                      <i className="fa-solid fa-box-open"></i>
                    </div>
                    <h4 className="gold-hover-text">Global Retail Packaging</h4>
                    <p>
                      Nitrogen-flushed retail-ready ground packages and whole bean
                      selections engineered for international end-user supermarket
                      placement and boutique cafe networks.
                    </p>
                    <span className="catalog-tag gold-bg">Supermarket Ready</span>
                  </div>

                  <div className="catalog-card gold-border">
                    <div className="catalog-card-icon gold-text">
                      <i className="fa-solid fa-seedling"></i>
                    </div>
                    <h4 className="gold-hover-text">Comprehensive Commodity Portfolio</h4>
                    <p>
                      Scaled export lines for premium tea variants, regional
                      spices, fresh-cut export flowers, agricultural pulses,
                      oil-rich sesame seeds, fresh vegetables, livestock meat
                      products, and certified precious gold assets.
                    </p>
                    <span className="catalog-tag gold-bg">Diversified Assets</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
}

export default CatalogPage;
