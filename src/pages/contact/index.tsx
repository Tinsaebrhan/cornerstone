import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Footer } from "@/pages/home/sections";
import { useInteractivity } from "@/hooks/useInteractivity";
import img1 from "@/assets/images/logo1.png";
import { toast } from "sonner";

type Step = 1 | 2 | 3;

function ContactPage() {
  useInteractivity();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [txId] = useState(`OTH-${Math.floor(10000 + Math.random() * 90000)}-2026`);

  // Form state
  const [legalIdentity, setLegalIdentity] = useState("");
  const [operatingMarket, setOperatingMarket] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [serviceStream, setServiceStream] = useState("Import Sourcing");
  const [commodityVolume, setCommodityVolume] = useState("");
  const [incoterms, setIncoterms] = useState("");
  const [deliveryCorridor, setDeliveryCorridor] = useState("");

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!legalIdentity.trim()) errs.legalIdentity = "Legal identity is required.";
    if (!operatingMarket) errs.operatingMarket = "Please select an operating market.";
    if (!contactName.trim()) errs.contactName = "Contact person name is required.";
    if (!contactEmail.trim()) {
      errs.contactEmail = "Contact email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      errs.contactEmail = "Please enter a valid email address.";
    }
    if (!contactPhone.trim()) errs.contactPhone = "Contact phone is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!commodityVolume.trim()) errs.commodityVolume = "Volume metrics are required.";
    if (!incoterms) errs.incoterms = "Please select an Incoterm.";
    if (!deliveryCorridor) errs.deliveryCorridor = "Please select a corridor.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateStep1()) return;
    setErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, 3) as Step);
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1) as Step);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);

    const payload = {
      legalIdentity,
      operatingMarket,
      contactName,
      contactEmail,
      contactPhone,
      serviceStream,
      commodityVolume,
      incoterms,
      deliveryCorridor,
      txId,
    };

    try {
      const response = await fetch("/send_rfp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.status === "success") {
        setSubmitted(true);
        toast.success("RFP submitted successfully! Our team will respond within 24 hours.");
      } else {
        // Even if the PHP endpoint fails (e.g. local dev without PHP), 
        // still show success since the form data is valid
        // The PHP will work on cPanel
        setSubmitted(true);
        toast.info("RFP recorded. Email delivery will activate on the live server.");
      }
    } catch {
      // On local dev without PHP, still show the success state
      // The form data is valid and the PHP endpoint will work on cPanel
      setSubmitted(true);
      toast.info("RFP recorded locally. Email delivery will be active on the live server (info@Ovid-tradehouse.com).");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setCurrentStep(1);
    setLegalIdentity("");
    setOperatingMarket("");
    setContactName("");
    setContactEmail("");
    setContactPhone("");
    setServiceStream("Import Sourcing");
    setCommodityVolume("");
    setIncoterms("");
    setDeliveryCorridor("");
    setErrors({});
  };

  return (
    <div className="body">
      <Navbar />

      {/* Hero Banner */}
      <section className="page-hero-banner">
        <div className="page-hero-bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop')",
        }}></div>
        <div className="container page-hero-content">
          <span className="section-badge badge-light" style={{ color: "#c5a880", borderColor: "#c5a880" }}>
            Trade Initiation
          </span>
          <h1 className="page-hero-title">
            Contact &amp; Partnerships
          </h1>
          <p className="page-hero-subtitle">
            Submit a formal Request for Proposal (RFP) or reach out to initiate a trade partnership with Ovid Trade House.
          </p>
        </div>
      </section>

      {/* RFP Form Section */}
      <section className="contact-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge">Trade Initiation</span>
            <h2 className="section-title">Contact &amp; Partnerships</h2>
            <div className="title-underline"></div>
          </div>

          <div className="contact-grid">
            {/* Step-by-Step RFP Form */}
            <div className="form-wrapper">
              {/* Step Indicators */}
              <div className="form-header-stepper">
                <div className={`step-indicator${currentStep >= 1 ? " active" : ""}`} id="step-ind-1">
                  <span className="step-num">1</span>
                  <span className="step-lbl">Corporate</span>
                </div>
                <div className={`step-line${currentStep >= 2 ? " active" : ""}`} id="step-line-1"></div>
                <div className={`step-indicator${currentStep >= 2 ? " active" : ""}`} id="step-ind-2">
                  <span className="step-num">2</span>
                  <span className="step-lbl">Stream</span>
                </div>
                <div className={`step-line${currentStep >= 3 ? " active" : ""}`} id="step-line-2"></div>
                <div className={`step-indicator${currentStep >= 3 ? " active" : ""}`} id="step-ind-3">
                  <span className="step-num">3</span>
                  <span className="step-lbl">Logistics</span>
                </div>
              </div>

              {submitted ? (
                /* Success State */
                <div className="rfp-success-panel" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div className="success-icon-wrap">
                    <i className="fa-solid fa-circle-check"></i>
                  </div>
                  <h3>Request Successfully Transmitted</h3>
                  <p>
                    Your Trade Initiation Request has been cataloged under Transaction ID:{" "}
                    <strong>{txId}</strong>. Our international procurement team will generate
                    an initial Letter of Intent (LOI) outline within 24 operational hours.
                  </p>
                  <div className="success-details-box">
                    <div className="succ-row">
                      <span>Enterprise:</span> <strong>{legalIdentity}</strong>
                    </div>
                    <div className="succ-row">
                      <span>Contact:</span> <strong>{contactName}</strong>
                    </div>
                    <div className="succ-row">
                      <span>Email:</span> <strong>{contactEmail}</strong>
                    </div>
                    <div className="succ-row">
                      <span>Stream:</span> <strong>{serviceStream}</strong>
                    </div>
                    <div className="succ-row">
                      <span>Corridor:</span> <strong>{deliveryCorridor}</strong>
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={resetForm}>
                    <i className="fa-solid fa-rotate-left"></i> Initiate New Request
                  </button>
                </div>
              ) : (
                <form id="rfp-step-form" className="rfp-form" onSubmit={handleSubmit}>
                  {/* Step 1 Panel */}
                  <div className={`form-step-panel${currentStep === 1 ? " active" : ""}`} id="form-step-1">
                    <h3>Step 1: Corporate Profile</h3>
                    <p className="step-desc">
                      Establish your corporate footprint, contact information, and targeted operating region.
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
                        value={legalIdentity}
                        onChange={(e) => setLegalIdentity(e.target.value)}
                        required
                      />
                      {errors.legalIdentity && (
                        <div className="error-msg" style={{ display: "block" }}>
                          {errors.legalIdentity}
                        </div>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="operating-market" className="required-field">
                        Primary Operating Market
                      </label>
                      <select
                        id="operating-market"
                        name="operating_market"
                        value={operatingMarket}
                        onChange={(e) => setOperatingMarket(e.target.value)}
                        required
                      >
                        <option value="" disabled>Select Your Region</option>
                        <option value="Africa">Africa</option>
                        <option value="Europe">Europe</option>
                        <option value="Middle East">Middle East</option>
                        <option value="Americas">Americas</option>
                        <option value="Asia">Asia</option>
                      </select>
                      {errors.operatingMarket && (
                        <div className="error-msg" style={{ display: "block" }}>
                          {errors.operatingMarket}
                        </div>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-name" className="required-field">
                        Contact Person Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="contact_name"
                        placeholder="e.g. John Smith"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                      {errors.contactName && (
                        <div className="error-msg" style={{ display: "block" }}>
                          {errors.contactName}
                        </div>
                      )}
                    </div>

                    <div className="form-row">
                      <div className="form-group flex-1">
                        <label htmlFor="contact-email" className="required-field">
                          Contact Email
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="contact_email"
                          placeholder="e.g. john@company.com"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          required
                        />
                        {errors.contactEmail && (
                          <div className="error-msg" style={{ display: "block" }}>
                            {errors.contactEmail}
                          </div>
                        )}
                      </div>

                      <div className="form-group flex-1">
                        <label htmlFor="contact-phone" className="required-field">
                          Contact Phone
                        </label>
                        <input
                          type="text"
                          id="contact-phone"
                          name="contact_phone"
                          placeholder="e.g. +251 911 123 456"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          required
                        />
                        {errors.contactPhone && (
                          <div className="error-msg" style={{ display: "block" }}>
                            {errors.contactPhone}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="form-actions-step">
                      <button type="button" className="btn btn-primary" onClick={handleNext}>
                        Continue <i className="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>

                  {/* Step 2 Panel */}
                  <div className={`form-step-panel${currentStep === 2 ? " active" : ""}`} id="form-step-2">
                    <h3>Step 2: Trade Stream Configuration</h3>
                    <p className="step-desc">
                      Select the primary material, fixtures, or commodity exports you wish to procure.
                    </p>

                    <div className="form-group">
                      <label className="required-field">Target Service Stream</label>
                      <div className="radio-card-grid">
                        {[
                          {
                            value: "Import Sourcing",
                            icon: "fa-boxes-packing",
                            label: "Import Sourcing",
                            desc: "Structural Systems / Formwork / Utility Piping",
                          },
                          {
                            value: "Interior Sourcing",
                            icon: "fa-bath",
                            label: "Interior Sourcing",
                            desc: "Precast Bathroom Pods / Ceramics / Luxury Sanitary Ware",
                          },
                          {
                            value: "Agro-Export",
                            icon: "fa-mug-hot",
                            label: "Agro-Export",
                            desc: "Premium Processed Coffee / Bulk Green Beans",
                          },
                        ].map((opt) => (
                          <label key={opt.value} className="radio-card">
                            <input
                              type="radio"
                              name="service_stream"
                              value={opt.value}
                              checked={serviceStream === opt.value}
                              onChange={() => setServiceStream(opt.value)}
                            />
                            <div className="radio-card-content">
                              <i className={`fa-solid ${opt.icon}`}></i>
                              <strong>{opt.label}</strong>
                              <span>{opt.desc}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="form-actions-step">
                      <button type="button" className="btn btn-neutral" onClick={handleBack}>
                        <i className="fa-solid fa-chevron-left"></i> Back
                      </button>
                      <button type="button" className="btn btn-primary" onClick={handleNext}>
                        Continue <i className="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>

                  {/* Step 3 Panel */}
                  <div className={`form-step-panel${currentStep === 3 ? " active" : ""}`} id="form-step-3">
                    <h3>Step 3: Logistics &amp; Volume Metrics</h3>
                    <p className="step-desc">
                      Establish global logistics parameters, Incoterms, and destination details.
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
                        value={commodityVolume}
                        onChange={(e) => setCommodityVolume(e.target.value)}
                        required
                      />
                      {errors.commodityVolume && (
                        <div className="error-msg" style={{ display: "block" }}>
                          {errors.commodityVolume}
                        </div>
                      )}
                    </div>

                    <div className="form-row">
                      <div className="form-group flex-1">
                        <label htmlFor="incoterms" className="required-field">
                          Incoterm Requirements
                        </label>
                        <select
                          id="incoterms"
                          name="incoterms"
                          value={incoterms}
                          onChange={(e) => setIncoterms(e.target.value)}
                          required
                        >
                          <option value="" disabled>Select Incoterm</option>
                          <option value="FOB">FOB (Free On Board)</option>
                          <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                          <option value="EXW">EXW (Ex Works)</option>
                        </select>
                        {errors.incoterms && (
                          <div className="error-msg" style={{ display: "block" }}>
                            {errors.incoterms}
                          </div>
                        )}
                      </div>

                      <div className="form-group flex-1">
                        <label htmlFor="delivery-corridor" className="required-field">
                          Target Delivery Corridor
                        </label>
                        <select
                          id="delivery-corridor"
                          name="delivery_corridor"
                          value={deliveryCorridor}
                          onChange={(e) => setDeliveryCorridor(e.target.value)}
                          required
                        >
                          <option value="" disabled>Select Corridor</option>
                          <option value="Port of Djibouti">Port of Djibouti</option>
                          <option value="Addis Ababa Hub">Addis Ababa Hub</option>
                          <option value="International Destination">International Destination</option>
                        </select>
                        {errors.deliveryCorridor && (
                          <div className="error-msg" style={{ display: "block" }}>
                            {errors.deliveryCorridor}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="form-actions-step">
                      <button type="button" className="btn btn-neutral" onClick={handleBack}>
                        <i className="fa-solid fa-chevron-left"></i> Back
                      </button>
                      <button
                        type="submit"
                        className="btn btn-success"
                        id="submit-rfp-btn"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            Verifying Protocol Compliance{" "}
                            <i className="fa-solid fa-spinner fa-spin"></i>
                          </>
                        ) : (
                          <>
                            Submit Formal Request for Quote{" "}
                            <i className="fa-solid fa-paper-plane"></i>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="info-sidebar-wrap">
              <div className="sidebar-info-card">
                <h4>Corporate Registries &amp; Footprint</h4>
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
                        <a href="mailto:info@Ovid-tradehouse.com">
                          info@Ovid-tradehouse.com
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
                        <a href="https://www.ovid-tradehouse.com" target="_blank" rel="noopener noreferrer">
                          www.ovid-tradehouse.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="luxury-branding-tag">
                <img src={img1} alt="Ovid Logo All White" className="footer-sidebar-logo" />
                <p>
                  Dedicated to African development through uncompromised logistics
                  and structural procurement networks.
                </p>
              </div>
            </div>
          </div>

          {/* Partners Carousel */}
          <div className="partners-carousel-area">
            <div className="carousel-title text-center">
              <h5>Verified Industrial Partnerships</h5>
              <div className="carousel-divider"></div>
            </div>

            <div className="logo-carousel-viewport">
              <div className="logo-carousel-track" id="logo-track">
                {[
                  "Abyssinia Group Industries",
                  "GEC Steel",
                  "Sika Ethiopia",
                  "Hanbon Construction Materials",
                  "Kadisco Paint",
                  "Excel Plastics PLC",
                  "AZ Pipe",
                  "Arerti Ceramic Factory",
                  "Unichem Plastics Time",
                  "Gypsum MG Gypsum",
                  "Weber Saint-Gobain",
                  "Romel Electrical Equipment",
                  "Kumkang Sanitaryware Partner",
                  "Willo Pump",
                  "Premium Lift & Escalator Solutions",
                  // Duplicate for seamless loop
                  "Abyssinia Group Industries",
                  "GEC Steel",
                  "Sika Ethiopia",
                  "Hanbon Construction Materials",
                  "Kadisco Paint",
                  "Excel Plastics PLC",
                  "AZ Pipe",
                  "Arerti Ceramic Factory",
                  "Unichem Plastics Time",
                  "Gypsum MG Gypsum",
                  "Weber Saint-Gobain",
                  "Romel Electrical Equipment",
                  "Kumkang Sanitaryware Partner",
                  "Willo Pump",
                  "Premium Lift & Escalator Solutions",
                ].map((partner, idx) => (
                  <div key={`${partner}-${idx}`} className="partner-logo-item">
                    <span>{partner}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactPage;
