import { useState, useEffect, useRef } from "react";
import { FaGavel } from "react-icons/fa";
import { MdPeople, MdSyncAlt } from "react-icons/md";
import { useNavigate } from "react-router-dom"; // import useNavigate

const results = [
  {
    id: 1,
    amount: "$ 9,600,000",
    description: "Wrongful Death Vehicle Accident",
    icon: <MdSyncAlt className="text-white text-3xl" />,
    bgColor: "bg-[#C5A37C]",
  },
  {
    id: 2,
    amount: "$ 14,000,000",
    description: "Reversing A Denied Claim To Get You Paid",
    icon: <MdPeople className="text-white text-3xl" />,
    bgColor: "bg-[#0D1B2A]",
  },
  {
    id: 3,
    amount: "$ 14,000,000",
    description: "Commercial Vehicle Equity Accidents",
    icon: <FaGavel className="text-white text-3xl" />,
    bgColor: "bg-[#C5A37C]",
  },
];

export default function ProvenResultsSection() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate(); // initialize navigate

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const handleRedirect = () => {
    navigate("/team"); // navigate to Our Team page
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 px-4 sm:px-6 lg:px-10 font-marcellus max-w-7xl mx-auto"
    >
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side: Image */}
        <div
          className="w-full lg:w-1/2 rounded-lg shadow-lg overflow-hidden"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateX(0)" : "translateX(-100px)",
            transition: "opacity 700ms ease-out, transform 700ms ease-out",
          }}
        >
          <img
            src="/AboutUs.jpg"
            alt="Our Legal Experience"
            className="w-full h-auto"
          />
        </div>

        {/* Right Side: Text */}
        <div
          className="w-full lg:w-1/2 text-center lg:text-left"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateX(0)" : "translateX(100px)",
            transition: "opacity 700ms ease-out, transform 700ms ease-out",
          }}
        >
          <div className="flex justify-center lg:justify-start items-center mb-4">
            <div className="w-6 h-[1px] bg-[#C4A27A] mr-3"></div>
            <p className="uppercase text-[#C4A27A] tracking-widest text-sm font-medium">
              Our Experience
            </p>
            <div className="w-6 h-[1px] bg-[#C4A27A] ml-3"></div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Trusted Legal Experts Delivering Real Results
          </h2>

          <p className="text-[#0D1B2A] text-base sm:text-lg mb-6">
            With decades of combined experience, our attorneys have recovered
            millions for clients across a wide range of cases. We fight
            fearlessly, reverse denied claims, and win justice for the injured
            and wronged.
          </p>

          <button
            onClick={handleRedirect} // add onClick handler
            className="bg-[#0D1B2A] text-white px-6 py-3 rounded hover:bg-[#1a2c45] transition"
          >
            SEE OUR FULL RECORD
          </button>
        </div>
      </div>
    </section>
  );
}
