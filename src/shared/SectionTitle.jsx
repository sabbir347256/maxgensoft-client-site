import { Orbit } from "lucide-react";

const SectionTitle = ({
  tag,
  title,
  highlight,
  center = true,
  light = false,
}) => {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <Orbit size={16} />
        {tag}
      </span>
      <h2
        className={`mt-3 text-3xl font-bold leading-tight md:text-4xl ${light ? "text-white" : "text-navy"}`}
      >
        {title}{" "}
        {highlight && (
          <span className={light ? "text-accent" : "text-primary"}>
            {highlight}
          </span>
        )}
      </h2>
    </div>
  );
};

export default SectionTitle;
