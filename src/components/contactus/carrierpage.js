import React from "react";
import { BriefcaseIcon, MailIcon, UsersIcon } from "lucide-react"; // optional icons

function CareersSection() {
  return (
    <section className="bg-gradient-to-br from-[#fdfdfd] to-[#f3f3f3] text-[#061737] py-16 px-4 sm:px-8 md:px-16 lg:px-32 font-marcellus">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#061737]">
            Careers at Our Firm
          </h2>
          <p className="mt-4 text-md sm:text-lg text-gray-600">
            Join a firm committed to developing future leaders in Litigation,
            Insolvency, IP, and Tax.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white shadow-md rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition">
            <UsersIcon className="text-[#c4a588]" />
            <div>
              <h3 className="text-lg font-semibold mb-1">Mentorship</h3>
              <p className="text-sm text-gray-600">
                Learn under experienced litigators with practical insights.
              </p>
            </div>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition">
            <BriefcaseIcon className="text-[#c4a588]" />
            <div>
              <h3 className="text-lg font-semibold mb-1">Court Exposure</h3>
              <p className="text-sm text-gray-600">
                Hands-on experience across courts, tribunals & regulatory bodies.
              </p>
            </div>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition">
            <MailIcon className="text-[#c4a588]" />
            <div>
              <h3 className="text-lg font-semibold mb-1">Incentives</h3>
              <p className="text-sm text-gray-600">
                Structured evaluation with performance-linked growth.
              </p>
            </div>
          </div>
        </div>

        {/* Apply Info */}
        <div className="text-center">
          <p className="text-base sm:text-lg text-[#061737] font-medium mb-2">
             Send your CV to:{" "}
            <a
              href="mailto:careers@XYZ.com"
              className="text-[#c4a588] underline hover:text-[#a8784f] transition"
            >
              careers@XYZ.com
            </a>
          </p>
          <p className="text-sm text-gray-600 mt-2">
            * Internships open to law students (2<sup>nd</sup>–5<sup>th</sup> year).
          </p>
        </div>
      </div>
    </section>
  );
}

export default CareersSection;
