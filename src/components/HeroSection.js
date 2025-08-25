import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
export default function HeroSection({ isBlurred }) {
  const [animate, setAnimate] = useState(false);
    const navigate = useNavigate();
   const handleRedirect = () => {
    navigate('/about'); // navigate to About Us page
  };
  useEffect(() => {
    if (!isBlurred) {
      const timer = setTimeout(() => setAnimate(true), 100);
      return () => clearTimeout(timer);
    } else {
      // Reset animation state immediately when blurred
      setAnimate(false);
    }
  }, [isBlurred]);



  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat text-white w-full font-marcellus"
      style={{ backgroundImage: "url('/assets/bg.png')" }}
    >
      {isBlurred && (
        <div className="absolute inset-0 bg-white bg-opacity-30 z-10 pointer-events-none"></div>
      )}

      <div
        className={`bg-[#0D1B2A]/80 relative z-20 ${
          isBlurred ? "blur-sm pointer-events-none select-none" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* Text sliding in from left */}
          <div
            className="text-center md:text-left transition-transform transition-opacity duration-700 ease-out"
            style={{
              opacity: !isBlurred && animate ? 1 : isBlurred ? 1 : 0,
              transform:
                !isBlurred && animate ? "translateX(0)" : "translateX(-80px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "700ms",
              transitionTimingFunction: "ease-out",
            }}
          >
            <p className="text-[#C4A27A] uppercase tracking-widest text-sm mb-4">
              XYZ – Your Strategic Legal Ally
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold leading-tight mb-6">
              Commerce & Intellectual <br /> Property Experts
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-8">
              We provide focused, high-impact legal representation in commercial
              litigation, Intellectual Property Rights, Insolvency & Bankruptcy,
              GST, and Taxation Law. Whether representing leading brands or guiding
              businesses through financial restructuring, our team delivers trusted,
              court-tested legal strategy and advocacy across India’s premier forums.
            </p>
             <button
      onClick={handleRedirect}
      className="bg-[#C4A27A] hover:bg-[#a98b6b] text-white px-8 py-3 rounded-md uppercase tracking-wider text-sm"
    >
      Read More
    </button>
          </div>

          {/* Image sliding in from right */}
          <div
            className="flex justify-center md:justify-end relative transition-transform transition-opacity duration-700 ease-out"
            style={{
              opacity: !isBlurred && animate ? 1 : isBlurred ? 1 : 0,
              transform:
                !isBlurred && animate ? "translateX(0)" : "translateX(80px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "700ms",
              transitionTimingFunction: "ease-out",
            }}
          >
            <img
              src="/assets/2.png"
              alt="Legal Experts"
              className="h-auto w-[754px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
