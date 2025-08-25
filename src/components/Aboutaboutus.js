import { useState, useEffect, useRef } from "react";
import { Gavel, Landmark } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutSection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const [leftVisible, setLeftVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);

  useEffect(() => {
    const options = { threshold: 0.3 };

    const leftObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLeftVisible(true);
        leftObserver.disconnect();
      }
    }, options);

    const rightObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRightVisible(true);
        rightObserver.disconnect();
      }
    }, options);

    if (leftRef.current) leftObserver.observe(leftRef.current);
    if (rightRef.current) rightObserver.observe(rightRef.current);

    return () => {
      if (leftRef.current) leftObserver.unobserve(leftRef.current);
      if (rightRef.current) rightObserver.unobserve(rightRef.current);
    };
  }, []);

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white font-marcellus">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Left Image with slide from left */}
        <div
          ref={leftRef}
          className="w-full lg:w-1/2 flex justify-center"
          style={{
            opacity: leftVisible ? 1 : 0,
            transform: leftVisible ? "translateX(0)" : "translateX(-80px)",
            transition: "opacity 700ms ease-out, transform 700ms ease-out",
          }}
        >
          <img
            src="/About1.jpg"
            alt="Law Firm Office"
            className="w-full max-w-lg h-auto rounded-md shadow-md object-cover"
          />
        </div>

        {/* Right Text with slide from right */}
        <div
          ref={rightRef}
          className="w-full lg:w-1/2 text-[#0f1b3d]"
          style={{
            opacity: rightVisible ? 1 : 0,
            transform: rightVisible ? "translateX(0)" : "translateX(80px)",
            transition: "opacity 700ms ease-out, transform 700ms ease-out",
          }}
        >
          <p className="uppercase text-[#a68160] tracking-wider text-sm sm:text-base mb-2">
            About Us
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
            Strategic Legal Counsel. <br className="hidden sm:block" />
            Pragmatic Execution.
          </h2>

          <p className="text-gray-600 mb-4 text-base leading-relaxed">
            XYZ Legal is a modern law firm committed to delivering strategic and solution-oriented legal services. With deep expertise in litigation,
            insolvency, and intellectual property, we cater to a wide range of clients including startups, corporations, and individual professionals.
          </p>

          <p className="text-gray-600 mb-4 text-base leading-relaxed">
            We pride ourselves on combining deep legal insight with a practical approach to problem-solving. Our team is dedicated to upholding the highest standards of integrity,
            responsiveness, and client satisfaction.
          </p>

          <p className="text-gray-600 mb-6 text-base leading-relaxed">
            Whether you're navigating regulatory hurdles, protecting your brand, or resolving disputes, XYZ Legal ensures tailored legal strategies to support your long-term success.
          </p>

          {/* Features */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mb-6">
            <div className="flex items-start gap-3">
              <Landmark className="w-8 h-8 text-[#c79d7c]" />
              <div>
                <h4 className="font-semibold text-lg">Expertise Across</h4>
                <p className="font-bold text-lg -mt-1">Legal Domains</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Gavel className="w-8 h-8 text-[#c79d7c]" />
              <div>
                <h4 className="font-semibold text-lg">Focused On</h4>
                <p className="font-bold text-lg -mt-1">Client Results</p>
              </div>
            </div>
          </div>

          {/* Read More Button */}
          <div>
            <Link
              to="/blog"
              className="inline-block bg-[#0D1B2A] text-white px-6 py-3 rounded hover:bg-[#1a2c45] transition"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
