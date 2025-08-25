import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EndFooter from "../components/EndFooter";
import TopHeader from "../components/topNavbar";

const Disclaimer = () => {
  const handleAccept = () => {
    alert("You have accepted the disclaimer.");

  };

  return (
    <>
      <TopHeader />
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 bg-white border border-gray-200 shadow-lg rounded-lg text-gray-800 font-marcellus">
        <h1 className="text-3xl text-[#C4A27A] font-bold mb-4 text-navy">Disclaimer</h1>

        <p className="mb-4">
          Under the rules of the Bar Council of India, <span className="font-semibold text-navy">XYZ</span> is prohibited from
          soliciting work or advertising in any form or manner. By accessing this
          website, <span className="text-navy underline">www.xyz.com</span>, you acknowledge that:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>You are seeking information about <span className="text-navy font-medium">XYZ</span> of your own accord...</li>
          <li>This website should not be construed as providing legal advice for any purpose.</li>
          <li>All information is for general informational purposes only.</li>
          <li>No lawyer‑client relationship is created by using this site.</li>
          <li><span className="text-navy">XYZ</span> is not liable for actions taken based on this information.</li>
          <li>Always seek competent legal counsel in your jurisdiction.</li>
          <li>Third-party links are neither endorsements nor referrals.</li>
          <li>The communication tools here should not be used for confidential or sensitive info.</li>
          <li>The contents of this website are the intellectual property of <span className="text-navy font-medium">XYZ</span>.</li>
        </ul>

        <p className="mt-6 mb-2 font-semibold">
          We prioritize your privacy. Before proceeding, we encourage you to read
          our privacy policy and terms of use to understand how we handle your data:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>The types of information we collect and why.</li>
          <li>How your information is used.</li>
          <li>Measures taken to secure your data.</li>
          <li>Your rights in managing your personal information.</li>
          <li>Information sharing with trusted partners.</li>
        </ul>

        <p className="mt-4">
          For more information, please read our{" "}
          <a href="/terms" className="text-gold hover:underline focus:outline-none focus:ring-2 focus:ring-gold">
            terms of use
          </a>{" "}
          and{" "}
          <a href="/privacy-policy" className="text-gold hover:underline focus:outline-none focus:ring-2 focus:ring-gold">
            privacy policy
          </a>.
        </p>

        {/* Accept Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleAccept}
            className="bg-[#A9745B] text-white px-6 py-2 rounded shadow hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-lg"
          >
            Accept
          </button>
        </div>
      </div>
      <Footer />
      <EndFooter />
    </>
  );
};

export default Disclaimer;
