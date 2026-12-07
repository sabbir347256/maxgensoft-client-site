import Link from "next/link";
import { Puzzle } from "lucide-react";

const Logo = ({ light = false }) => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
        <Puzzle size={22} />
      </span>
      <span className={`text-2xl font-bold ${light ? "text-white" : "text-navy"}`}>
        Maxgen <span className="text-primary">Soft</span>
      </span>
    </Link>
  );
};

export default Logo;
