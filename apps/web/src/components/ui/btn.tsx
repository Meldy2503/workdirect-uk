import Link from "next/link";
import React from "react";

interface BtnProps {
  bg?: string;
  colour?: string;
  btnText: string;
  href?: string;
  icon?: React.ReactNode;
}

const Btn = ({
  btnText,
  colour = "text-background",
  bg = "bg-gradient-primary",
  href = "/",
  icon,
}: BtnProps) => {
  return (
    <Link
      href={href}
      className={`${bg} ${colour} inline-flex w-fit items-center justify-center gap-2.5 rounded-full px-10 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-95 shadow-[0_0_32px_rgba(56,189,248,0.28)]`}
    >
      {icon && (
        <span className="inline-flex shrink-0 items-center ">{icon}</span>
      )}
      <span>{btnText}</span>
    </Link>
  );
};

export default Btn;
