"use client";

import { useLanguage } from "@/context/LanguageContext";

const ProgressCircle = ({ value, label, text }) => {
  const { num } = useLanguage();
  const r = 34;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="#e3e6ff" strokeWidth="6" />
          <circle
            cx="40" cy="40" r={r} fill="none" stroke="#6a4cf5" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c - (c * value) / 100}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-sm font-bold text-navy">{num(value)}%</span>
      </div>
      <div>
        <h4 className="font-bold text-navy">{label}</h4>
        <p className="text-sm">{text}</p>
      </div>
    </div>
  );
};

export default ProgressCircle;
