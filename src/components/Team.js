import React, { useState } from "react";
import { Link } from "react-router-dom";

const teamMembers = [
  {
    id: 1,
    name: "Mr. Akhilesh Gupta",
    title: "Register & Insolvency Professional",
    image: "/Akhilesh.jpg",
    bio: "Detailed info about Mr. Akhilesh Gupta goes here.",
    isOwner: true,
  },
  {
    id: 2,
    name: "Mr. Tanmay Sharma",
    title: "Advocate – Delhi High Court",
    image: "https://via.placeholder.com/150",
    bio: "Detailed info about Mr. Tanmay Sharma goes here.",
    isOwner: true,
  },
  {
    id: 3,
    name: "Mr. Anurag Basu",
    title: "B.Com, FCA, DISA, DIRM, LL.B.",
    image: "https://via.placeholder.com/150",
    bio: "Detailed info about Associates & Paralegals goes here.",
    isOwner: false,
  },
];

function OurTeamSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeDetailsId, setActiveDetailsId] = useState(null);

  const toggleDetails = (id) => {
    setActiveDetailsId(activeDetailsId === id ? null : id);
  };

  return (
    <div className="bg-[#061737] text-white py-20 px-6 lg:px-24 flex flex-col lg:flex-row gap-10 relative font-marcellus">
      {/* Left content */}
      <div className="lg:w-1/2 space-y-8">
        <div className="flex items-center justify-start mb-4">
          <div className="w-6 h-[1px] bg-[#C4A27A] mr-3"></div>
          <p className="uppercase text-[#C4A27A] tracking-widest text-sm font-medium">
            OUR TEAM
          </p>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold leading-snug">
          Dedicated to Leading Legal Solutions
        </h2>
        {/* Use Link for navigation */}
        <Link
          to="/team"
          className="inline-block bg-[#c4a588] text-white px-6 py-3 rounded-md hover:bg-[#a98968] transition-all duration-300"
        >
          READ MORE
        </Link>
      </div>

      {/* Right content */}
      <div className="lg:w-1/2 relative">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            onMouseEnter={() => setHoveredId(member.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="flex justify-between items-center border-t border-white/10 py-6 relative"
          >
            <div>
              <p className="text-xl font-medium">
                <span className="text-white mr-2">
                  {String(member.id).padStart(2, "0")}
                </span>
                {member.isOwner ? (
                  <a href="/team" className="hover:underline">
                    {member.name}
                  </a>
                ) : (
                  member.name
                )}
              </p>
              <p className="text-[#c4a588] mt-1">{member.title.toUpperCase()}</p>
            </div>

            {/* Arrow button */}
            <button
              onClick={() => toggleDetails(member.id)}
              className="text-2xl text-[#c4a588] transform rotate-45 focus:outline-none"
              aria-label="Toggle details"
            >
              &#8594;
            </button>

            {/* Hover Image */}
            {hoveredId === member.id && (
              <div className="absolute -right-28 top-1/2 -translate-y-1/2 w-40 rotate-3 shadow-lg transition-transform duration-300 z-10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="rounded-md object-cover"
                />
              </div>
            )}

            {/* Bio Details */}
            {activeDetailsId === member.id && (
              <div className="absolute bg-[#1e2a4d] text-white p-4 rounded-md shadow-lg top-full mt-2 left-0 w-full z-20">
                <p>{member.bio}</p>
                <button
                  className="mt-2 text-sm text-[#c4a27a] underline"
                  onClick={() => setActiveDetailsId(null)}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurTeamSection;
