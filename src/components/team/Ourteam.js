// src/components/team/OurTeam.jsx

import React from "react";
import { Link } from "react-router-dom";
import { teamMembersTop } from "./teamMembers";

const OurTeam = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-marcellus text-black">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center space-x-2 text-[#C4A27A] text-sm uppercase font-medium">
          <div className="w-6 h-[1px] bg-[#C4A27A]"></div>
          <span>Our Team</span>
          <div className="w-6 h-[1px] bg-[#C4A27A]"></div>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold mt-2">
          Exceptional Legal Dedicated Team
        </h2>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
        {teamMembersTop.map((member) => (
          <Link
            key={member.slug}
            to={`/team/${member.slug}`}
            className="text-left block"
          >
            <div className="w-full h-[360px] bg-gray-100 rounded-lg shadow-lg mb-4 overflow-hidden relative">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-sm italic mb-2">{member.role}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
