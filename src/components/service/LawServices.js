import React, { useState } from 'react';
import{ Link} from 'react-router-dom'
const practiceAreas = [
  {
    title: "Commercial Litigation",
    summary:
      "We advise and represent clients in breach of contract, shareholder disputes, commercial fraud, and arbitration proceedings.",
    details:
      "We advise and represent clients across a wide range of commercial disputes, from breach of contract and shareholder disagreements to commercial fraud and complex arbitration proceedings. Our firm has a results-driven approach that combines procedural acumen with deep commercial insight. We appear before the High Courts, commercial courts, arbitral tribunals, and appellate forums across the country.",
    image: "/assets/13.jpg"
  },
  {
    title: "Intellectual Property Rights (IPR)",
    summary:
      "We help protect trademarks and enforce IP rights through litigation and strategy across platforms.",
    details:
      "We have successfully represented clients in trademark infringement and passing-off suits, particularly before the Delhi High Court. We assist in sending cease-and-desist notices, obtaining injunctions, securing damages, and implementing brand protection measures both offline and online. We guide our clients for execution of local commission on the Defendant’s premise where counterfeit/impugned product is stored/manufactured. We advise on jurisdiction strategy under Section 134 of the Trademarks Act and support digital enforcement on e-commerce platforms. Our services include IP strategy consulting, portfolio management, opposition and rectification, IP licensing, anti-counterfeiting, domain name disputes, and copyright enforcement.",
    image: "/assets/12.jpg"
  },
  {
    title: "Insolvency & Bankruptcy (IBC)",
    summary:
      "We represent creditors and debtors in CIRP, liquidation, and restructuring with strategic legal guidance.",
    details:
      `We guide creditors, debtors, and resolution professionals through the Corporate Insolvency Resolution Process (CIRP), liquidation, and restructuring under the Insolvency and Bankruptcy Code, 2016. We represent secured and unsecured creditors, provide legal strategy for CoC negotiations, assist in filing claims, and support resolution planning and litigation before NCLT and NCLAT.

Corporate Insolvency Resolution Process (CIRP):
1. Initiation if default exceeds ₹1 lakh.
2. NCLT admission & moratorium.
3. Appointment of IRP/RP & CoC.
4. Resolution plans with ≥66% CoC approval.
5. Sanction & completion within 330 days.

Recovery During Insolvency:
- Secured: SARFAESI enforcement or CIRP; priority in liquidation.
- Unsecured: Demand notice, insolvency petition, post-priority claims.

Support:
- Secured: Enforcement, valuation, CoC strategy.
- Unsecured: Notice, litigation, strategy.`,
    image: "/assets/11.jpg"
  },
  {
    title: "Taxation & GST",
    summary:
      "We offer advisory and litigation services for GST and direct tax with cross-border expertise.",
    details:
      `Our firm offers comprehensive advisory on both direct and indirect taxation matters, including GST compliance, litigation before tribunals and High Courts, and handling tax notices and audits. 

GST Advisory:
- Registration, returns, reconciliations
- Transaction structuring
- ITC disputes & bogus invoice defence
- Representation for notices, summons, and anti-profiteering

Direct Tax:
- TDS/TCS, capital gains, exemptions
- Assessments, appeals (ITAT, CIT-A)
- Search & seizure representation
- International taxation under DTAA`,
    image: "/assets/4.jpg"
  },
  {
    title: "Advisory & Regulatory Compliance",
    summary:
      "We advise businesses on contracts, structuring, data protection, licensing, and ESG obligations.",
    details:
      `We ensure clients meet central and state-level statutory obligations.

Corporate Advisory:
- Contracts: JV, NDAs, shareholder, vendor
- Structuring: LLP, Pvt Ltd, M&A
- Legal opinions on regulatory grey areas

Licensing:
- FSSAI, Trade License, Drug License
- Labour laws, MSME, IEC, SEZ compliance

Tech & ESG:
- Digital Data Protection Act & IT Act compliance
- Draft privacy policies, breach support
- ESG integration in contracts, CSR under Companies Act
- Representation before regulators & pollution boards`,
    image: "/assets/5.jpg"
  }
];

const LegalServicesPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const categories = practiceAreas.map(area => area.title);

  const handleCategoryClick = (idx) => {
    const section = document.getElementById(`section-${idx}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setOpenIndex(idx); // Auto expand the section
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-20 py-8 font-marcellus scroll-smooth">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="bg-[#f9f5f1] p-4 w-full md:w-1/3">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleCategoryClick(idx)}
              className={`block w-full text-left px-4 py-3 mb-2 rounded transition-all duration-300 ${
                openIndex === idx
                  ? "bg-[#c2a78f] text-white scale-[1.02]"
                  : "bg-white text-black hover:bg-[#f0e8e2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hero Image */}
        <div className="w-full md:w-2/3">
          <img
            src="/team-photo.jpg"
            alt="Law Team"
            className="rounded w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Practice Areas */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-8 font-marcellus text-black">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">Practice Areas</h2>
        </div>

        <div className="space-y-8">
          {practiceAreas.map((area, index) => (
            <div
              key={index}
              id={`section-${index}`}
              className="bg-white rounded-md shadow-md border border-[#c2a78f] p-4 sm:p-6 transition-all scroll-mt-28"
            >
              {/* Title and Summary */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg sm:text-2xl font-semibold text-[#c2a78f]">
                  {area.title}
                </h3>
                <span className="text-2xl font-bold text-[#c2a78f]">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>
              <p className="text-black text-sm sm:text-base mt-2">{area.summary}</p>

              {/* Expanded Content */}
              {openIndex === index && (
                <div className="mt-4 flex flex-col md:flex-row gap-4 sm:gap-6">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full md:w-1/2 h-64 sm:h-80 object-cover rounded-lg"
                  />
                  <p className="text-gray-600 text-sm sm:text-base whitespace-pre-line leading-relaxed md:w-1/2">
                    {area.details}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="relative mt-10 rounded-lg overflow-hidden h-[350px] md:h-[400px]">
          <img
            src="/lawyer-question.jpg"
            alt="Ask a Lawyer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 md:px-12 lg:px-20">
            <h2 className="text-white text-3xl md:text-4xl font-serif max-w-md leading-snug mb-4">
              Didn’t get it?<br />Send Us Your Questions.
            </h2>
            <Link
      to="/contact"
      className="bg-[#c2a78f] text-white px-6 py-3 rounded shadow w-fit text-center"
    >
      Contact Experts
    </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalServicesPage;
