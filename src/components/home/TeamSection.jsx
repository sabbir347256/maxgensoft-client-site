"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import TeamCard from "@/components/common/TeamCard";
import { useLanguage } from "@/context/LanguageContext";
import { useTeamMembers } from "@/lib/hooks/useApi";

const TeamSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { data: apiResponse } = useTeamMembers({ limit: 50 });

  const apiTeam = Array.isArray(apiResponse?.data)
    ? apiResponse.data
    : Array.isArray(apiResponse)
      ? apiResponse
      : [];

  const team = apiTeam.length > 0 ? apiTeam : data?.team || [];
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(limit, team.length);
  const canSlide = team.length > visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + team.length) % team.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % team.length);
  };

  const displayedTeam = Array.from({ length: visibleCount }, (_, idx) => {
    return team[(startIndex + idx) % team.length];
  });

  if (team.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-white py-10 lg:py-10 min-h-screen">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-44 w-96 text-slate-200/70"
        viewBox="0 0 380 180"
        fill="none"
      >
        <path
          d="M 40 0 L 110 70 H 240 L 290 20 H 380"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M 120 0 L 175 55 H 295 L 345 105 H 380"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="40"
          cy="0"
          r="4"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="0"
          r="4"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M 185 88 L 193 96 L 185 104 M 197 88 L 205 96 L 197 104 M 209 88 L 217 96 L 209 104"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="container-x relative z-10">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 select-none text-5xl font-extrabold uppercase tracking-wider text-[#684DF4]/[0.06] sm:text-6xl md:text-7xl"
          >
            TEAM
          </span>

          <SectionTitle
            tag={t.team.tag}
            title={t.team.title}
            highlight={t.team.highlight}
          />
        </div>

        <div className="relative">
          {canSlide && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous team members"
              className="absolute -left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-left-14"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayedTeam.map((m, idx) => (
              <TeamCard
                key={`${m._id || m.id || m.name}-${startIndex}-${idx}`}
                member={m}
                index={idx}
              />
            ))}
          </div>

          {canSlide && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next team members"
              className="absolute -right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-right-14"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
