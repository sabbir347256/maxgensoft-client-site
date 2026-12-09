"use client";

import Link from "next/link";
import { User, Plus } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const defaultTeamImages = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=900&auto=format&fit=crop",
];

const TeamCard = ({ member, index = 0 }) => {
  const memberImage =
    member.image || defaultTeamImages[index % defaultTeamImages.length];

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white p-3.5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:bg-[#684DF4] hover:shadow-[0_20px_45px_rgba(104,77,244,0.28)]">
      <svg
        aria-hidden="true"
        viewBox="0 0 300 120"
        fill="none"
        className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-48 opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      >
        <circle
          cx="220"
          cy="95"
          r="55"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        <circle
          cx="220"
          cy="95"
          r="35"
          stroke="#FFFFFF"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <path
          d="M 130 110 Q 185 65 265 95"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative">
        <Link
          href="/team-details"
          className="relative block overflow-hidden rounded-lg"
        >
          <ImagePlaceholder
            icon={User}
            tone={member.tone}
            image={memberImage}
            className="h-72 w-full rounded-lg transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#070B1E]/0 transition-colors duration-500 group-hover:bg-[#070B1E]/15" />
        </Link>

        <Link
          href="/team-details"
          aria-label={member.name}
          className="absolute -bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#684DF4]/25 p-1 transition-all duration-500 ease-out group-hover:rotate-90 group-hover:bg-white/25"
        >
          <span className="grid h-full w-full place-items-center rounded-full bg-[#684DF4] text-white shadow-md transition-colors duration-500 group-hover:bg-white group-hover:text-[#684DF4]">
            <Plus size={18} strokeWidth={2.5} />
          </span>
        </Link>
      </div>

      <div className="relative z-10 pb-3 pt-6 text-center">
        <h3 className="text-lg font-bold text-[#0F172A] transition-colors duration-300 group-hover:text-white">
          <Link href="/team-details">{member.name}</Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-[#684DF4] transition-colors duration-300 group-hover:text-white/90">
          {member.role}
        </p>
      </div>
    </div>
  );
};

export default TeamCard;
