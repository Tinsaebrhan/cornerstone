// import { useEffect, useState } from "react";

// type HeroProps = {
//   setPortfolioTab?: (tab: number) => void;
// };

// const slides = [
//   "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
//   "https://images.unsplash.com/photo-1596416608512-1f874997543f?q=80&w=2070&auto=format&fit=crop",
// ];

// function Hero({ setPortfolioTab }: HeroProps) {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const goToSlide = (index: number) => {
//     setCurrentSlide(index);
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section id="home" className="hero-section">
//       <div className="hero-slider">
//         {slides.map((image, index) => (
//           <div
//             key={index}
//             className={`slide ${currentSlide === index ? "active" : ""}`}
//             style={{
//               backgroundImage: `linear-gradient(
//                 rgba(10, 20, 36, 0.7),
//                 rgba(6, 10, 18, 0.85)
//               ), url('${image}')`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="container hero-container">
//         <div className="hero-content">
//           <span className="badge hero-badge">
//             <i className="fa-solid fa-globe animate-spin"></i> Cornerstone
//             Subsidiary of Ovid Group
//           </span>

//           <h1 className="hero-title animate-up">
//             Global Reach,
//             <br />
//             <span className="accent-text">Local Excellence.</span>
//           </h1>

//           <p className="hero-subtext animate-up-delayed">
//             Established in 2018 as a cornerstone subsidiary of the esteemed Ovid
//             Group, Ovid Trade House bridges international markets to fuel East
//             Africa&apos;s industrial, infrastructural, and economic development.
//           </p>

//           <div className="hero-actions animate-up-delayed">
//             <a
//               href="#portfolio"
//               className="btn btn-primary"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setPortfolioTab?.(0);
//                 document
//                   .getElementById("portfolio")
//                   ?.scrollIntoView({ behavior: "smooth" });
//               }}
//             >
//               <i className="fa-solid fa-cubes"></i> Procure Materials
//             </a>

//             <a
//               href="#portfolio"
//               className="btn btn-secondary"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setPortfolioTab?.(3);
//                 document
//                   .getElementById("portfolio")
//                   ?.scrollIntoView({ behavior: "smooth" });
//               }}
//             >
//               <i className="fa-solid fa-seedling"></i> Explore Commodities
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="slider-indicators">
//         {slides.map((_, index) => (
//           <span
//             key={index}
//             className={`indicator ${currentSlide === index ? "active" : ""}`}
//             onClick={() => goToSlide(index)}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Hero;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useThemeStore from "@/store/theme";
import logo1 from "@/assets/images/logo1.png";
import logo2 from "@/assets/images/logo2.png";

const slides = [
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596416608512-1f874997543f?q=80&w=2070&auto=format&fit=crop",
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { theme } = useThemeStore();

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="hero-slider">
        {slides.map((image, index) => (
          <div
            key={index}
            className={`slide ${currentSlide === index ? "active" : ""}`}
            style={{
              backgroundImage: `url('${image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}
      </div>

      <div className="container hero-container">
        <div className="hero-content" style={{ textAlign: "center", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <img
            src={theme === "dark" ? logo1 : logo2}
            alt="Ovid Trade House Logo"
            className="hero-logo-large animate-up"
          />

          <span className="badge hero-badge">
            <i className="fa-solid fa-globe animate-spin"></i> Cornerstone
            Subsidiary of Ovid Holding
          </span>

          <h1 className="hero-title animate-up">
            Global Reach,
            <br />
            <span className="accent-text">Local Excellence.</span>
          </h1>

          <p className="hero-subtext animate-up-delayed" style={{ textAlign: "center" }}>
            Established in 2018 as a cornerstone subsidiary of the esteemed Ovid
            Holding, Ovid Trade House bridges international markets to fuel East
            Africa&apos;s industrial, infrastructural, and economic development.
          </p>

          <div className="hero-actions animate-up-delayed" style={{ display: "flex", gap: "16px", justifyContent: "center", width: "100%", flexWrap: "wrap", marginTop: "16px" }}>
            <Link to="/contact" className="btn btn-primary">
              <i className="fa-solid fa-paper-plane"></i> Initiate RFP
            </Link>
            <a
              href="/Company Profile Ovid Trade House.pdf"
              download="Company Profile Ovid Trade House.pdf"
              className="btn btn-secondary"
            >
              <i className="fa-solid fa-file-pdf"></i> Download Profile
            </a>
          </div>
        </div>
      </div>

      <div className="slider-indicators">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`indicator ${currentSlide === index ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
