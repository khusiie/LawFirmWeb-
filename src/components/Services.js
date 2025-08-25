// components/LegalServicesSection.js
import { useRef } from "react";
import { FaBalanceScale } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Commercial Litigation",
    description:
      "Strategic representation in contract disputes, shareholder issues, arbitration, and fraud matters before High Courts and tribunals.",
    image: "/assets/1.jpg",
    iconColor: "text-[#C5A37C]",
    number: "01",
  },
  {
    id: 2,
    title: "Intellectual Property Rights",
    description:
      "Trademark litigation, brand enforcement, cease & desist, domain disputes, and online infringement actions.",
    image: "/assets/2.jpg",
    iconColor: "text-[#0D1B2A]",
    number: "02",
  },
  {
    id: 3,
    title: "Insolvency & Bankruptcy",
    description:
      "Legal advisory for CIRP, liquidation, CoC strategy, creditor representation, and NCLT/NCLAT litigation.",
    image: "/assets/3.jpg",
    iconColor: "text-[#0D1B2A]",
    number: "03",
  },
  {
    id: 4,
    title: "Taxation & GST",
    description:
      "Direct and indirect tax litigation, GST compliance, input credit disputes, and transaction structuring.",
    image: "/assets/4.jpg",
    iconColor: "text-[#C5A37C]",
    number: "04",
  },
  {
    id: 5,
    title: "Advisory & Compliance",
    description:
      "End-to-end legal documentation, contracts, licensing, and regulatory compliance across business sectors.",
    image: "/assets/5.jpg",
    iconColor: "text-[#C5A37C]",
    number: "05",
  },
];

export default function LegalServicesSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#FDF8F5] py-16 px-4 md:px-10 font-marcellus relative">
      {/* Title */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="flex justify-center items-center mb-4">
          <div className="w-6 h-[1px] bg-[#C4A27A] mr-3"></div>
          <p className="uppercase text-[#C4A27A] tracking-widest text-sm font-medium">
            Our Services
          </p>
          <div className="w-6 h-[1px] bg-[#C4A27A] ml-3"></div>
        </div>
        <h2 className="text-4xl font-bold text-[#0D1B2A]">Practice Areas</h2>
      </div>

      {/* Scrollable Cards */}
      <div className="relative max-w-7xl mx-auto">
      <div
  ref={scrollRef}
  className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide snap-x snap-mandatory"
>
          {services.map((service) => (
            <div
              key={service.id}
              className="min-w-[300px] bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                <FaBalanceScale className={`text-4xl ${service.iconColor}`} />
                <div className="text-5xl font-bold text-gray-100 absolute top-4 right-6 opacity-10">
                  {service.number}
                </div>
                <h3 className="text-xl font-semibold text-[#0D1B2A]">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Scroll Buttons */}
        <div className="flex justify-center mt-8 gap-6">
          <button
            onClick={() => scroll("left")}
            className="bg-[#0D1B2A] text-white p-3 rounded-full hover:bg-[#1b2e49] transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-[#0D1B2A] text-white p-3 rounded-full hover:bg-[#1b2e49] transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
