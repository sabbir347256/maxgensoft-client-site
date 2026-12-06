import Link from "next/link";
import { User, Plus } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const TeamCard = ({ member }) => {
  return (
    <div className="rounded-xl bg-white p-3 shadow-lg">
      <Link href="/team-details" className="relative block">
        <ImagePlaceholder icon={User} tone={member.tone} className="h-72 rounded-lg" />
        <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-primary text-white">
          <Plus size={16} />
        </span>
      </Link>
      <div className="py-4 text-center">
        <h3 className="text-lg font-bold text-navy">
          <Link href="/team-details" className="hover:text-primary">{member.name}</Link>
        </h3>
        <p className="text-sm">{member.role}</p>
      </div>
    </div>
  );
};

export default TeamCard;
