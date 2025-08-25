"use client";
import { useEffect, useState } from "react";

const CookieContent = ({ onAccept }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => setVisible(true), 100); // slight delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Optional backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />

      <div
        className={`fixed inset-x-0 bottom-0 z-50 font-marcellus transform transition-transform duration-500 ease-in-out ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="w-full max-h-[60vh] overflow-y-auto bg-white border border-gray-300 shadow-2xl p-3 text-sm rounded">
          <h1 className="text-xl text-black font-bold mb-2 text-navy">Disclaimer</h1>

          <p className="mb-2">
            Under the rules of the Bar Council of India,{" "}
            <span className="font-semibold text-navy">XYZ</span> is prohibited
            from soliciting work or advertising in any form or manner. By
            accessing this website,{" "}
            <span className="text-navy underline">www.xyz.com</span>, you
            acknowledge that:
          </p>

          <p>
            You are seeking information about{" "}
            <span className="text-navy font-medium">XYZ</span> of your own
            accord. This website should not be construed as providing legal
            advice. All information is for general informational purposes only.
            No lawyer‑client relationship is created by using this site.{" "}
            <span className="text-navy">XYZ</span> is not liable for actions
            taken based on this info. Always seek competent legal counsel in
            your jurisdiction. Third-party links are neither endorsements nor
            referrals. Do not use communication tools here for sensitive
            information. Content is the intellectual property of{" "}
            <span className="text-navy font-medium">XYZ</span>.
          </p>

          <p className="mt-4 mb-1 font-semibold">
            We prioritize your privacy. Read our privacy policy and terms of use to
            understand:
          </p>

          <p className="text-gray-800">
            How your information is used, data security measures, your data rights,
            and information sharing with partners.
          </p>

          <p className="mt-3">
            For more, see our{" "}
            <a
              href="/terms"
              className="text-gold hover:underline focus:outline-none focus:ring-2 focus:ring-gold"
            >
              terms of use
            </a>{" "}
            and{" "}
            <a
              href="/privacy-policy"
              className="text-gold hover:underline font-bold focus:outline-none focus:ring-2 focus:ring-gold"
            >
              privacy policy
            </a>
            .
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 pt-3">
            <button
              onClick={onAccept}
              className="bg-[#A9745B] text-white px-12 py-2.5 text-sm rounded shadow hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookieContent;
