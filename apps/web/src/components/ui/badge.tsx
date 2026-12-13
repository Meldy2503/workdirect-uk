import React from "react";

interface BadgeProps {
  bg?: string;
  colour?: string;
  icon?: React.ReactNode;
  text: React.ReactNode;
  className?: string;
}

const Badge = ({
  bg = "border-white/10 bg-white/[0.03]",
  colour = "text-slate-300",
  icon,
  text,
  className = "",
}: BadgeProps) => {
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase backdrop-blur-sm ${bg} ${colour} ${className}`}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      {text}
    </div>
  );
};

export default Badge;
