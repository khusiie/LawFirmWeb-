import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { teamMembersTop } from "./teamMembers";

const TeamMemberProfile = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const member = teamMembersTop.find((m) => m.slug === slug);

  if (!member) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Member Not Found</h2>
        <button
          onClick={() => navigate("/team")}
          className="text-[#c2a78f] underline"
        >
          Back to Team
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8 font-marcellus text-black">
      <button
        onClick={() => navigate("/team")}
        className="mb-8 text-[#c2a78f] underline"
      >
        &larr; Back to Team
      </button>
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={member.image}
          alt={member.name}
          className="rounded-lg object-cover w-full md:w-1/3 h-80"
        />
        <div>
          <h1 className="text-4xl font-bold mb-4">{member.name}</h1>
          <p className="text-lg italic mb-6">{member.role}</p>
          <p className="whitespace-pre-line leading-relaxed text-gray-800">
            {member.bio}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberProfile;
