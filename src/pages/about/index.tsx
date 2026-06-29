import Navbar from "@/components/Navbar";
import { About, Footer } from "@/pages/home/sections";
import Message from "@/pages/home/sections/message";
import biniyamImg from "@/assets/images/biniyam.jpg";
import awardsImg from "@/assets/images/awards.png";
import { useInteractivity } from "@/hooks/useInteractivity";

function AboutPage() {
  useInteractivity();

  return (
    <div className="body">
      <Navbar />

      {/* Hero Banner */}
      <section className="page-hero-banner">
        <div className="page-hero-bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop')",
        }}></div>
        <div className="container page-hero-content">
          <span className="section-badge badge-light">Corporate Profile</span>
          <h1 className="page-hero-title">
            About Ovid Trade House
          </h1>
          <p className="page-hero-subtitle">
            Bridging international markets to fuel East Africa's industrial, infrastructural, and economic development.
          </p>
          <div style={{ marginTop: "24px" }}>
            <a
              href="/Company Profile Ovid Trade House.pdf"
              download="Company Profile Ovid Trade House.pdf"
              className="btn btn-primary"
              style={{ background: "var(--color-gold-main)", borderColor: "var(--color-gold-main)" }}
            >
              <i className="fa-solid fa-file-pdf"></i> Download Company Profile
            </a>
          </div>
        </div>
      </section>

      {/* Main Corporate Mandate & Mission */}
      <About />

      {/* Executive Message */}
      <Message />

      {/* CEO Featured Section */}
      <section className="about-ceo-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge">Leadership</span>
            <h2 className="section-title">Chief Executive Officer</h2>
            <div className="title-underline"></div>
          </div>

          <div className="ceo-grid">
            {/* CEO Photo Card */}
            <div className="ceo-photo-card">
              <div className="ceo-photo-wrap">
                <img
                  src={biniyamImg}
                  alt="Ato Biniyam Beyene"
                  className="ceo-photo"
                />
              </div>
              <div className="ceo-photo-meta">
                <h3>Ato Biniyam Beyene</h3>
                <p>CEO, Ovid Trade House</p>
              </div>
            </div>

            {/* CEO Details */}
            <div className="ceo-details">
              <span className="ceo-mandate-label">Executive Mandate</span>
              <h3 className="ceo-details-title">
                Spearheading Innovation &amp; Growth
              </h3>
              <p>
                Under the visionary leadership of Ato Biniyam Beyene, Ovid Trade House coordinates complex multi-modal import channels, streamlines domestic supply logistics, and expands primary commodity exports. 
              </p>
              <p>
                By cementing strong direct-source relations with global manufacturers across China, Turkey, and the UAE, he ensures that East Africa's major infrastructure projects remain supplied with premium construction assets, bolstering regional self-reliance and economic resilience.
              </p>

              {/* CEO Quote */}
              <div className="ceo-quote-box">
                <p>
                  "Our goal is to build an elite, integrated commerce hub that matches global excellence with profound local responsibility. We don't just supply materials; we build the foundations for East Africa's future."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR Projects Section */}
      <section className="csr-section">
        <div className="container">
          <div className="section-title-area text-center">
            <span className="section-badge">Social Impact</span>
            <h2 className="section-title">Corporate Social Responsibility</h2>
            <div className="title-underline"></div>
            <p className="csr-subtitle">
              We are deeply committed to making a positive, tangible impact on the regional communities we serve.
            </p>
          </div>

          <div className="csr-grid">
            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-house-chimney"></i>
              </div>
              <h4>Aware Residential Project</h4>
              <p>
                Full supply and apply painting works executed entirely at our own corporate expense (representing a donation of over 7 million Birr) to enhance community infrastructure.
              </p>
            </div>

            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <h4>Police Station Renovation</h4>
              <p>
                Funded and managed the renovation and final finishing of a new community police station near our primary construction project site, improving local safety.
              </p>
            </div>

            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-book-open"></i>
              </div>
              <h4>Abrehot Library Deliveries</h4>
              <p>
                Covered the full logistics, shipping, and customs clearance procedures for delivering 22,502 educational books to the prestigious Abrehot Library in Addis Ababa.
              </p>
            </div>

            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-hand-holding-heart"></i>
              </div>
              <h4>Community New Year Donations</h4>
              <p>
                Donated substantial supplies and financial aid to low-income citizens in the Akaki Kaliti sub-city, the regional home of our logistics warehouse operations.
              </p>
            </div>

            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-building"></i>
              </div>
              <h4>Head Office Renovation</h4>
              <p>
                Provided full refurbishment, deep cleaning, and paint restoration of the Ovid Group headquarters building, investing over 700,000 Birr.
              </p>
            </div>

            <div className="csr-card">
              <div className="csr-card-icon">
                <i className="fa-solid fa-users"></i>
              </div>
              <h4>Project Site Workers Care</h4>
              <p>
                Active social welfare and workforce recognition initiatives at the Lideta Project, promoting health, safety, and community integration for local personnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="awards-section">
        <div className="container">
          <div className="awards-grid">
            <div className="awards-text">
              <span className="section-badge">Accreditation</span>
              <h2 className="awards-title">
                Certificates, Awards &amp; Recognition
              </h2>
              <div className="title-underline" style={{ margin: "0" }}></div>
              <p>
                At Ovid Trade House, our commitment to excellence, structural safety, and innovation has been recognized through various national and international accolades. 
              </p>
              <p>
                These honors reflect our dedication to quality, our industry leadership, and our continuous efforts to exceed client expectations. They serve as a testament to the hard work and expertise of our team, inspiring us to strive for even greater success.
              </p>
            </div>

            <div className="awards-img-card">
              <img
                src={awardsImg}
                alt="Awards &amp; Certificates Showcase"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutPage;
