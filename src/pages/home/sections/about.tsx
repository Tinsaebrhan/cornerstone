import useThemeStore from "@/store/theme";
import logo1 from "@/assets/images/logo1.png";
import logo2 from "@/assets/images/logo2.png";

function About() {
  const { theme } = useThemeStore();

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title-area text-center">
          <span className="section-badge">Corporate Profile</span>
          <h2 className="section-title">About Us</h2>
          <div className="title-underline"></div>
        </div>

        {/* Executive Address (Clean Split Frame) */}
        <div className="executive-frame">
          <div className="exec-portrait-side">
            <div className="exec-card-glass">
              <img src={theme === "dark" ? logo1 : logo2} alt="Ovid Logo" className="exec-photo" />
              {/* <div className="exec-meta">
                <span className="exec-name">Yonas Tadesse</span>
                <span className="exec-title">
                  Chairman &amp; CEO, Ovid Holding
                </span>
              </div> */}
            </div>
          </div>

          <div className="exec-quote-side">
            <span className="quote-mark">“</span>

            <blockquote className="exec-quote">
              Since our inception in July 2018, Ovid Trade House has operated as
              a principal engine of economic growth across Africa. By aligning
              local operational excellence with robust global partnerships, we
              resolve systemic supply chain deficits, create sustainable
              employment, and introduce world-class infrastructure technologies
              to the regional landscape.
            </blockquote>

            <div className="exec-signature">
              <div className="sig-line"></div>
              <span className="sig-title">Official Corporate Mandate</span>
            </div>
          </div>
        </div>

        {/* Corporate Imperatives (Tabbed Panel Interface) */}
        <div className="imperatives-section">
          <div className="imperatives-tabs">
            <button
              className="imperative-tab-btn active"
              data-target="tab-vision"
            >
              <i className="fa-solid fa-eye"></i> Our Vision 2030
            </button>

            <button className="imperative-tab-btn" data-target="tab-mission">
              <i className="fa-solid fa-bullseye"></i> Our Mission
            </button>

            <button className="imperative-tab-btn" data-target="tab-price">
              <i className="fa-solid fa-award"></i> The P-R-I-C-E Standard
            </button>
          </div>

          <div className="imperatives-content-container">
            {/* Vision Tab */}
            <div className="imperative-panel active" id="tab-vision">
              <div className="panel-inner flex-layout">
                <div className="panel-icon-side">
                  <i className="fa-solid fa-compass-drafting"></i>
                </div>

                <div className="panel-text-side">
                  <h3>Architecting a United African Commerce Hub</h3>

                  <p className="lead-text">
                    To stand as the premier, definitive provider of first-class
                    integrated trade services and business solutions across the
                    African continent by 2030.
                  </p>

                  <p>
                    Our Vision 2030 maps our expansion strategies, connecting
                    sovereign hubs and introducing dynamic logistics protocols
                    that break trade boundaries.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission Tab */}
            <div className="imperative-panel" id="tab-mission">
              <div className="panel-inner flex-layout">
                <div className="panel-icon-side text-royal">
                  <i className="fa-solid fa-rocket"></i>
                </div>

                <div className="panel-text-side">
                  <h3>Three Pillars of Mission Execution</h3>

                  <ul className="mission-list">
                    <li>
                      <div className="li-icon">
                        <i className="fa-solid fa-hard-hat"></i>
                      </div>

                      <div>
                        <strong>Superior Project Execution:</strong> Ensuring
                        the swift, high-quality, and structurally sound delivery
                        of construction materials and heavy machinery.
                      </div>
                    </li>

                    <li>
                      <div className="li-icon">
                        <i className="fa-solid fa-chart-line"></i>
                      </div>

                      <div>
                        <strong>Compounding Corporate Growth:</strong> Securing
                        compounding corporate growth via premium agricultural
                        and coffee agro-exports.
                      </div>
                    </li>

                    <li>
                      <div className="li-icon">
                        <i className="fa-solid fa-hands-holding-child"></i>
                      </div>

                      <div>
                        <strong>Empowering Communities:</strong> Empowering our
                        workforce and regional communities through deep
                        corporate social responsibility and infrastructure
                        enablement.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* PRICE Values Tab */}
            <div className="imperative-panel" id="tab-price">
              <h3>Our Core Values</h3>

              <p className="text-center-desc">
                We represent the definitive benchmarks of ethical enterprise
                trade through five unyielding pillars.
              </p>

              <div className="price-grid">
                <div className="price-card">
                  <div className="price-letter">P</div>
                  <div className="price-card-inner">
                    <h4>Passionate</h4>
                    <p>
                      Embracing rapid market transformation and deploying highly
                      creative trade solutions.
                    </p>
                  </div>
                </div>

                <div className="price-card">
                  <div className="price-letter">R</div>
                  <div className="price-card-inner">
                    <h4>Reliable</h4>
                    <p>
                      Uncompromising commitment to operational excellence across
                      every localized contract.
                    </p>
                  </div>
                </div>

                <div className="price-card">
                  <div className="price-letter">I</div>
                  <div className="price-card-inner">
                    <h4>Innovative</h4>
                    <p>
                      Driving enterprise transactions with elite ethical and
                      technical standards.
                    </p>
                  </div>
                </div>

                <div className="price-card">
                  <div className="price-letter">C</div>
                  <div className="price-card-inner">
                    <h4>Collaborative</h4>
                    <p>
                      Ensuring absolute visibility, legal transparency, and
                      institutional accountability.
                    </p>
                  </div>
                </div>

                <div className="price-card">
                  <div className="price-letter">E</div>
                  <div className="price-card-inner">
                    <h4>Environment</h4>
                    <p>
                      Exercising profound ecological responsibility throughout
                      our global logistics footprints.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
