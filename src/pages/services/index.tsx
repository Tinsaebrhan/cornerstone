import Navbar from "@/components/Navbar";
import { Footer } from "@/pages/home/sections";
import { useInteractivity } from "@/hooks/useInteractivity";

function ServicesPage() {
  useInteractivity();

  return (
    <div className="body">
      <Navbar />

      {/* Hero Banner */}
      <section className="page-hero-banner">
        <div className="page-hero-bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop')",
        }}></div>
        <div className="container page-hero-content">
          <span className="section-badge badge-light">Operational Portfolio</span>
          <h1 className="page-hero-title">
            Logistics &amp; Trade Services
          </h1>
          <p className="page-hero-subtitle">
            End-to-end procurement, multi-modal transit infrastructure, and turnkey supply-apply services designed for East Africa's fastest-growing projects.
          </p>
        </div>
      </section>

      {/* Main Services Section (accordion) */}
      <section className="services-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge badge-light">Operational Portfolio</span>
            <h2 className="section-title text-white">
              Integrated Logistics &amp; Trade Services
            </h2>
            <div className="title-underline underline-light"></div>
          </div>

          <div className="services-wrapper">
            <div className="services-decor-side">
              <div className="decor-image-card">
                <div className="decor-image-overlay"></div>
                <div className="decor-content">
                  <h3>Sovereign Transit Capabilities</h3>
                  <p>
                    We deploy dedicated transport networks by air, sea, and land
                    to guarantee steady material pathways.
                  </p>
                  <div className="allocation-badge">
                    <span className="badge-num">3 Billion Birr</span>
                    <span className="badge-txt">Capital Infrastructure Allocation</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="services-accordion-side">
              {/* Accordion 1 */}
              <div className="accordion-item active">
                <button className="accordion-header">
                  <span className="acc-num">01</span>
                  <span className="acc-title">
                    Global Import Sourcing &amp; Direct Procurement
                  </span>
                  <span className="acc-chevron">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="accordion-collapse">
                  <div className="accordion-body">
                    <p>
                      Migrating away from single-source dependencies to optimize
                      supply chain resilience. We manage direct procurement
                      networks traversing Djibouti, mainland China, and Dubai,
                      facilitating trade finance, letter of credit (L/C)
                      administration, and sovereign compliance protocols.
                    </p>
                    <div className="acc-pills">
                      <span className="acc-pill">
                        <i className="fa-solid fa-shield-halved"></i> Resilient Supply
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-landmark"></i> Trade Finance
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-passport"></i> L/C Management
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion 2 */}
              <div className="accordion-item">
                <button className="accordion-header">
                  <span className="acc-num">02</span>
                  <span className="acc-title">Sovereign Logistics Infrastructure</span>
                  <span className="acc-chevron">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="accordion-collapse">
                  <div className="accordion-body">
                    <p>
                      We aggressively address cross-border supply shocks through
                      structured capital deployment into dedicated shipping
                      vessels, strategic heavy-duty trucking fleets, and
                      specialized air cargo solutions—anchored by double-deck
                      Boeing-747 capacity.
                    </p>
                    <div className="acc-pills">
                      <span className="acc-pill">
                        <i className="fa-solid fa-ship"></i> Owned Shipping Vessels
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-truck-moving"></i> Trucking Fleets
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-plane"></i> Boeing-747 Air Cargo
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion 3 */}
              <div className="accordion-item">
                <button className="accordion-header">
                  <span className="acc-num">03</span>
                  <span className="acc-title">
                    Domestic Market Stabilization &amp; Local Supply
                  </span>
                  <span className="acc-chevron">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="accordion-collapse">
                  <div className="accordion-body">
                    <p>
                      Partnering intimately with elite domestic industries to
                      generate continuous job growth while guaranteeing steady
                      access to structural materials, finishing elements, and
                      industrial inputs.
                    </p>
                    <div className="acc-pills">
                      <span className="acc-pill">
                        <i className="fa-solid fa-handshake"></i> Industrial Partners
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-people-roof"></i> Job Growth
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-cubes-stacked"></i> Steady Materials
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion 4 */}
              <div className="accordion-item">
                <button className="accordion-header">
                  <span className="acc-num">04</span>
                  <span className="acc-title">
                    Turnkey Supply &amp; Structural Application Services
                  </span>
                  <span className="acc-chevron">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="accordion-collapse">
                  <div className="accordion-body">
                    <p>
                      Beyond asset supply, Ovid Trade House delivers specialized
                      on-site implementation teams for technical surface
                      preparation and insulation. This includes high-pressure
                      laminate (HPL) system installations, membrane/cementitious
                      waterproofing configurations, wall putty application, epoxy
                      floor coatings, and weather-resistant architectural paint
                      finishes.
                    </p>
                    <div className="acc-pills">
                      <span className="acc-pill">
                        <i className="fa-solid fa-screwdriver-wrench"></i> On-Site Application
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-droplet-slash"></i> Waterproofing
                      </span>
                      <span className="acc-pill">
                        <i className="fa-solid fa-paint-roller"></i> Epoxy &amp; Finishes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Expansion Detail */}
      <section className="logistics-expansion-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge">Infrastructure</span>
            <h2 className="section-title">Logistics Expansion &amp; Fleet Assets</h2>
            <div className="title-underline"></div>
            <p className="logistics-subtitle">
              Ovid Trade House is actively investing in building a self-reliant, multi-modal transport fleet to eliminate dependence on third-party logistics.
            </p>
          </div>

          <div className="logistics-fleet-grid">
            {[
              {
                icon: "fa-ship",
                title: "Maritime Fleet",
                desc: "Investing in dedicated shipping vessels to manage sea freight from China and the Middle East through the Port of Djibouti — the primary gateway for landlocked Ethiopia.",
                tag: "Sea Corridor",
              },
              {
                icon: "fa-truck-moving",
                title: "Heavy-Duty Trucking",
                desc: "An expanding fleet of heavy-duty semi-trailer trucks for cross-border haulage from Djibouti to Addis Ababa and regional distribution hubs across Ethiopia.",
                tag: "Land Transport",
              },
              {
                icon: "fa-plane-departure",
                title: "Air Cargo — Boeing 747",
                desc: "Premium double-deck air freight charter access via Boeing-747 for time-critical, high-value specialized cargo requiring rapid continental delivery.",
                tag: "Air Freight",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="fleet-card"
              >
                <div className="fleet-card-icon">
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <span className="fleet-card-tag">
                  {item.tag}
                </span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Manufacturing */}
      <section
        className="manufacturing-section"
      >
        <div className="container">
          <div className="manufacturing-grid">
            <div>
              <span className="section-badge badge-light">Manufacturing Division</span>
              <h2 className="manufacturing-title">
                Industrial Self-Reliance Initiative
              </h2>
              <p className="manufacturing-text">
                Ovid Trade House is actively progressing into domestic manufacturing of chemical, electrical, and polymer products. This forward-looking strategy mitigates foreign currency deficits while creating a vertically integrated supply chain.
              </p>
              <p className="manufacturing-text">
                By producing critical materials domestically — from construction chemicals and waterproofing compounds to PVC conduit systems — we reduce import dependencies and strengthen the economic ecosystem of the nation.
              </p>
              <div className="manufacturing-checklist">
                {["Construction Chemicals", "Polymer & PVC Products", "Electrical Components", "Waterproofing Systems"].map((item) => (
                  <div key={item} className="manufacturing-check-item">
                    <i className="fa-solid fa-circle-check"></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="manufacturing-stats-grid">
              {[
                { num: "5B", label: "Birr", desc: "Manufacturing Capital Allocation" },
                { num: "100+", label: "Experts", desc: "Specialist Engineering Team" },
                { num: "3B", label: "Birr", desc: "Logistics Infrastructure" },
                { num: "$3M", label: "USD/Mo", desc: "Monthly Import Capacity" },
              ].map((stat) => (
                <div
                  key={stat.label + stat.desc}
                  className="manufacturing-stat-card"
                >
                  <div className="stat-num">{stat.num}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-desc">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
}

export default ServicesPage;
