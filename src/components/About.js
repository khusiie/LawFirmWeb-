import { useState, useEffect, useRef } from "react";
import { ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";  // import useNavigate

export default function AboutSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();  // initialize navigate

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReadMore = () => {
    navigate("/about");  // redirect to aboutus page
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white text-center px-4 py-16 md:py-24 text-base font-marcellus relative max-w-7xl mx-auto"
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(40px)",
        transitionProperty: "opacity, transform",
        transitionDuration: "700ms",
        transitionTimingFunction: "ease-out",
      }}
    >
      <div className="flex justify-center items-center mb-8">
        <div className="w-6 h-[1px] bg-[#C4A27A] mr-3"></div>
        <p className="uppercase text-[#C4A27A] tracking-widest text-sm font-medium">
          About Us
        </p>
        <div className="w-6 h-[1px] bg-[#C4A27A] ml-3"></div>
      </div>

      <h2 className="text-[#0A1D35] font-normal font-opensans text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-5xl mx-auto">
        XYZ is a strategic legal advisory firm led by seasoned professionals with
        deep expertise in litigation, insolvency, and intellectual property. With
        proven representation before India's top courts, we deliver court-tested
        solutions in corporate restructuring, trademark protection, and
        high-stakes disputes — ensuring long-term resilience and growth for our
        clients.
      </h2>

      <div className="mt-10">
        <button
          onClick={handleReadMore}  // added onClick handler here
          className="bg-[#0A1D35] text-white px-8 py-4 rounded-md text-sm uppercase tracking-wide hover:bg-[#172b4d] transition"
        >
          Read More
        </button>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="bg-[#C4A27A] text-white p-3 rounded-md shadow-md hover:bg-[#a98b6b] transition"
        >
          <ChevronUp size={20} />
        </button>
      </div>
    </section>
  );
}
