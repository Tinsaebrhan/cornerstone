import img1 from "@/assets/images/logo1.png";
function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-title-area text-center">
          <span className="section-badge">Trade Initiation</span>
          <h2 className="section-title">Contact & Partnerships</h2>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          {/* Step-by-Step RFP Form (Ant Form Component) */}
          <div className="form-wrapper">
            <div className="form-header-stepper">
              <div className="step-indicator active" id="step-ind-1">
                <span className="step-num">1</span>
                <span className="step-lbl">Corporate</span>
              </div>
              <div className="step-line" id="step-line-1"></div>
              <div className="step-indicator" id="step-ind-2">
                <span className="step-num">2</span>
                <span className="step-lbl">Stream</span>
              </div>
              <div className="step-line" id="step-line-2"></div>
              <div className="step-indicator" id="step-ind-3">
                <span className="step-num">3</span>
                <span className="step-lbl">Logistics</span>
              </div>
            </div>

            <form
              id="rfp-step-form"
              className="rfp-form"
              action="mailto:Info@ovid-tradehouse.com"
              method="GET"
            >
              {/* Step 1 Panel */}
              <div className="form-step-panel active" id="form-step-1">
                <h3>Step 1: Corporate Profile</h3>
                <p className="step-desc">
                  Establish your corporate footprint and targeted operating
                  region.
                </p>

                <div className="form-group">
                  <label htmlFor="legal-identity" className="required-field">
                    Enterprise Legal Identity
                  </label>
                  <input
                    type="text"
                    id="legal-identity"
                    name="legal_identity"
                    placeholder="e.g. Ovid Construction PLC"
                    required
                  />
                  <div className="error-msg" id="error-legal">
                    Legal identity is required.
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="operating-market" className="required-field">
                    Primary Operating Market
                  </label>
                  <select
                    id="operating-market"
                    name="operating_market"
                    required
                  >
                    <option value="" disabled selected>
                      Select Your Region
                    </option>
                    <option value="Africa">Africa</option>
                    <option value="Europe">Europe</option>
                    <option value="Middle East">Middle East</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                  </select>
                  <div className="error-msg" id="error-market">
                    Please select an operating market.
                  </div>
                </div>

                <div className="form-actions-step">
                  <button
                    type="button"
                    className="btn btn-primary"
                    // onClick="nextStep(1)"
                  >
                    Continue <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>

              {/* Step 2 Panel */}
              <div className="form-step-panel" id="form-step-2">
                <h3>Step 2: Trade Stream Configuration</h3>
                <p className="step-desc">
                  Select the primary material, fixtures, or commodity exports
                  you wish to procure.
                </p>

                <div className="form-group">
                  <label className="required-field">
                    Target Service Stream
                  </label>
                  <div className="radio-card-grid">
                    <label className="radio-card">
                      <input
                        type="radio"
                        name="service_stream"
                        value="Import Sourcing"
                        defaultChecked
                      />
                      <div className="radio-card-content">
                        <i className="fa-solid fa-boxes-packing"></i>
                        <strong>Import Sourcing</strong>
                        <span>
                          Structural Systems / Formwork / Utility Piping
                        </span>
                      </div>
                    </label>
                    <label className="radio-card">
                      <input
                        type="radio"
                        name="service_stream"
                        value="Interior Sourcing"
                      />
                      <div className="radio-card-content">
                        <i className="fa-solid fa-bath"></i>
                        <strong>Interior Sourcing</strong>
                        <span>
                          Precast Bathroom Pods / Ceramics / Luxury Sanitary
                          Ware
                        </span>
                      </div>
                    </label>
                    <label className="radio-card">
                      <input
                        type="radio"
                        name="service_stream"
                        value="Agro-Export"
                      />
                      <div className="radio-card-content">
                        <i className="fa-solid fa-mug-hot"></i>
                        <strong>Agro-Export</strong>
                        <span>Premium Processed Coffee / Bulk Green Beans</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="form-actions-step">
                  <button
                    type="button"
                    className="btn btn-neutral"
                    // onClick="prevStep(2)"
                  >
                    <i className="fa-solid fa-chevron-left"></i> Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    // onClick="nextStep(2)"
                  >
                    Continue <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>

              {/* Step 3 Panel */}
              <div className="form-step-panel" id="form-step-3">
                <h3>Step 3: Logistics & Volume Metrics</h3>
                <p className="step-desc">
                  Establish global logistics parameters, Incoterms, and
                  destination details.
                </p>

                <div className="form-group">
                  <label htmlFor="commodity-volume" className="required-field">
                    Estimated Commodity Volume
                  </label>
                  <input
                    type="text"
                    id="commodity-volume"
                    name="commodity_volume"
                    placeholder="e.g. 500 Metric Tons / 20 Containers"
                    required
                  />
                  <div className="error-msg" id="error-volume">
                    Volume metrics are required.
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label htmlFor="incoterms" className="required-field">
                      Incoterm Requirements
                    </label>
                    <select id="incoterms" name="incoterms" required>
                      <option value="" disabled selected>
                        Select Incoterm
                      </option>
                      <option value="FOB">FOB (Free On Board)</option>
                      <option value="CIF">
                        CIF (Cost, Insurance & Freight)
                      </option>
                      <option value="EXW">EXW (Ex Works)</option>
                    </select>
                    <div className="error-msg" id="error-incoterm">
                      Please select an Incoterm.
                    </div>
                  </div>

                  <div className="form-group flex-1">
                    <label
                      htmlFor="delivery-corridor"
                      className="required-field"
                    >
                      Target Delivery Corridor
                    </label>
                    <select
                      id="delivery-corridor"
                      name="delivery_corridor"
                      required
                    >
                      <option value="" disabled selected>
                        Select Corridor
                      </option>
                      <option value="Port of Djibouti">Port of Djibouti</option>
                      <option value="Addis Ababa Hub">Addis Ababa Hub</option>
                      <option value="International Destination">
                        International Destination
                      </option>
                    </select>
                    <div className="error-msg" id="error-corridor">
                      Please select a corridor.
                    </div>
                  </div>
                </div>

                <div className="form-actions-step">
                  <button
                    type="button"
                    className="btn btn-neutral"
                    // onClick="prevStep(3)"
                  >
                    <i className="fa-solid fa-chevron-left"></i> Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn-success"
                    id="submit-rfp-btn"
                  >
                    Submit Formal Request for Quote{" "}
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </form>

            {/* Success State Component */}
            <div className="rfp-success-panel" id="rfp-success-panel">
              <div className="success-icon-wrap">
                <i className="fa-solid fa-circle-check"></i>
              </div>
              <h3>Request Successfully Transmitted</h3>
              <p>
                Your Trade Initiation Request has been cataloged under
                Transaction ID:{" "}
                <strong id="success-tx-id">OTH-99827-2026</strong>. Our
                international procurement team will generate an initial Letter
                of Intent (LOI) outline within 24 operational hours.
              </p>
              <div className="success-details-box">
                <div className="succ-row">
                  <span>Enterprise:</span> <strong id="succ-legal"></strong>
                </div>
                <div className="succ-row">
                  <span>Stream:</span> <strong id="succ-stream"></strong>
                </div>
                <div className="succ-row">
                  <span>Corridor:</span> <strong id="succ-corridor"></strong>
                </div>
              </div>
              <button
                className="btn btn-primary"
                //    onClick="resetRfpForm()"
              >
                <i className="fa-solid fa-rotate-left"></i> Initiate New Request
              </button>
            </div>
          </div>

          {/* Corporate Footprint, Registry details */}
          <div className="info-sidebar-wrap">
            <div className="sidebar-info-card">
              <h4>Corporate Registries & Footprint</h4>
              <div className="sidebar-list">
                <div className="sidebar-item">
                  <div className="sidebar-icon">
                    <i className="fa-solid fa-map-location-dot"></i>
                  </div>
                  <div className="sidebar-text">
                    <h5>Headquarters</h5>
                    <p>Ovid Holding Business Park, Addis Ababa, Ethiopia.</p>
                  </div>
                </div>

                <div className="sidebar-item">
                  <div className="sidebar-icon">
                    <i className="fa-solid fa-ship"></i>
                  </div>
                  <div className="sidebar-text">
                    <h5>Global Operational Corridors</h5>
                    <p>Dubai Trade Hub | Djibouti Maritime Logistics Hub.</p>
                  </div>
                </div>

                <div className="sidebar-item">
                  <div className="sidebar-icon">
                    <i className="fa-solid fa-envelope-open-text"></i>
                  </div>
                  <div className="sidebar-text">
                    <h5>Digital Point of Contact</h5>
                    <p>
                      <a href="mailto:info@ovid-tradehouse.com">
                        info@ovid-tradehouse.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="sidebar-item">
                  <div className="sidebar-icon">
                    <i className="fa-solid fa-globe"></i>
                  </div>
                  <div className="sidebar-text">
                    <h5>Sovereign Domain</h5>
                    <p>
                      <a
                        href="https://www.ovid-tradehouse.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        www.ovid-tradehouse.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Luxury Branding Tag */}
            <div className="luxury-branding-tag">
              <img
                src={img1}
                alt="Ovid Logo All White"
                className="footer-sidebar-logo"
              />
              <p>
                Dedicated to African development through uncompromised logistics
                and structural procurement networks.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Industrial Partnerships Showcase (Logo Carousel) */}
        <div className="partners-carousel-area">
          <div className="carousel-title text-center">
            <h5>Verified Industrial Partnerships</h5>
            <div className="carousel-divider"></div>
          </div>

          <div className="logo-carousel-viewport">
            <div className="logo-carousel-track" id="logo-track">
              {/* Group 1: Construction */}
              <div className="partner-logo-item">
                <span>Abyssinia Group Industries</span>
              </div>
              <div className="partner-logo-item">
                <span>GEC Steel</span>
              </div>
              <div className="partner-logo-item">
                <span>Sika Ethiopia</span>
              </div>
              <div className="partner-logo-item">
                <span>Hanbon Construction Materials</span>
              </div>
              <div className="partner-logo-item">
                <span>Kadisco Paint</span>
              </div>
              {/* Group 2: Polymers */}
              <div className="partner-logo-item">
                <span>Excel Plastics PLC</span>
              </div>
              <div className="partner-logo-item">
                <span>AZ Pipe</span>
              </div>
              <div className="partner-logo-item">
                <span>Arerti Ceramic Factory</span>
              </div>
              <div className="partner-logo-item">
                <span>Unichem Plastics Time</span>
              </div>
              <div className="partner-logo-item">
                <span>Gypsum MG Gypsum</span>
              </div>
              <div className="partner-logo-item">
                <span>Weber Saint-Gobain</span>
              </div>
              {/* Group 3: Systems & Utilities */}
              <div className="partner-logo-item">
                <span>Romel Electrical Equipment</span>
              </div>
              <div className="partner-logo-item">
                <span>Kumkang Sanitaryware Partner</span>
              </div>
              <div className="partner-logo-item">
                <span>Willo Pump</span>
              </div>
              <div className="partner-logo-item">
                <span>Premium Lift & Escalator Solutions</span>
              </div>

              {/* Duplicate Group for Seamless Scrolling Loop */}
              <div className="partner-logo-item">
                <span>Abyssinia Group Industries</span>
              </div>
              <div className="partner-logo-item">
                <span>GEC Steel</span>
              </div>
              <div className="partner-logo-item">
                <span>Sika Ethiopia</span>
              </div>
              <div className="partner-logo-item">
                <span>Hanbon Construction Materials</span>
              </div>
              <div className="partner-logo-item">
                <span>Kadisco Paint</span>
              </div>
              <div className="partner-logo-item">
                <span>Excel Plastics PLC</span>
              </div>
              <div className="partner-logo-item">
                <span>AZ Pipe</span>
              </div>
              <div className="partner-logo-item">
                <span>Arerti Ceramic Factory</span>
              </div>
              <div className="partner-logo-item">
                <span>Unichem Plastics Time</span>
              </div>
              <div className="partner-logo-item">
                <span>Gypsum MG Gypsum</span>
              </div>
              <div className="partner-logo-item">
                <span>Weber Saint-Gobain</span>
              </div>
              <div className="partner-logo-item">
                <span>Romel Electrical Equipment</span>
              </div>
              <div className="partner-logo-item">
                <span>Kumkang Sanitaryware Partner</span>
              </div>
              <div className="partner-logo-item">
                <span>Willo Pump</span>
              </div>
              <div className="partner-logo-item">
                <span>Premium Lift & Escalator Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
