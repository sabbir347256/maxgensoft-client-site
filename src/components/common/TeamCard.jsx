"use client";

import { Mail, Phone, User } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const defaultTeamImages = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=900&auto=format&fit=crop",
];

const TeamCard = ({ member, index = 0 }) => {
  const memberImage =
    typeof member.image === "string" &&
    member.image.trim() !== "" &&
    !member.image.endsWith("/undefined")
      ? member.image
      : defaultTeamImages[index % defaultTeamImages.length];

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#684DF4]/40 hover:shadow-[0_18px_40px_rgba(104,77,244,0.12)]">
      <div className="relative h-72 w-full overflow-hidden bg-slate-100">
        {memberImage ? (
          <img
            src={memberImage}
            alt={member.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            icon={User}
            tone={member.tone ?? index}
            className="h-full w-full"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/65 via-slate-900/20 to-transparent" />

        {member.role && (
          <span className="absolute bottom-3.5 left-4 rounded-full bg-[#684DF4] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
            {member.role}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-[#0F172A] transition-colors duration-200 group-hover:text-[#684DF4]">
          {member.name}
        </h3>

        {member.bio && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {member.bio}
          </p>
        )}

        {(member.email || member.phone) && (
          <div className="mt-auto space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-2.5 truncate transition-colors hover:text-[#684DF4]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#684DF4]/10 text-[#684DF4]">
                  <Mail size={15} />
                </span>
                <span className="truncate">{member.email}</span>
              </a>
            )}

            {member.phone && (
              <a
                href={`tel:${member.phone}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#684DF4]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#684DF4]/10 text-[#684DF4]">
                  <Phone size={15} />
                </span>
                <span>{member.phone}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamCard;
