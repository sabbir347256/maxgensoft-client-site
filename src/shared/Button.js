import Link from "next/link";
import { ArrowRight } from "lucide-react";

const styles = {
  primary: "bg-primary text-white hover:bg-navy",
  light: "bg-white text-navy hover:bg-primary hover:text-white",
  outline: "border border-primary text-primary hover:bg-primary hover:text-white",
};

const Button = ({ href = "#", children, variant = "primary", className = "" }) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  );
};

export default Button;
