import Badge from "@/src/components/ui/badge";
import Btn from "@/src/components/ui/btn";
import PageWrapper from "@/src/components/ui/page-wrapper";
import { HERO_CATEGORIES } from "../data/hero-categories";
import { Search } from "lucide-react";

const HeroSection = () => {
  return (
    <PageWrapper bg="bg-background">
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none text-white absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_15%,rgba(56,189,248,0.2),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Top verification badge */}
        <Badge
          className="mb-8"
          bg="border-white/10 bg-white/[0.03]"
          colour="text-brand-sky"
          icon={
            <span className="inline-flex items-center justify-center rounded-[3px] border border-dashed border-brand-sky px-1 py-[2px] text-[9px] leading-none font-semibold tracking-wider ">
              GB
            </span>
          }
          text={
            <span className="text-brand-sky">VERIFIED AGENCY DIRECTORY</span>
          }
        />

        {/* Title */}
        <h1 className="text-4xl text-white leading-[1.14] font-semibold tracking-tight sm:text-5xl xl:text-[60px]">
          Find Verified UK Recruitment <br className="hidden md:inline" />
          Agencies that{" "}
          <span className="gradient-underline">Actually Hire</span>.
        </h1>

        {/* Subtitle */}
        <p className="mt-8 mb-11 max-w-2xl text-sm leading-relaxed text-brand-gray-sec/90 sm:text-base">
          Stop guessing on Facebook and WhatsApp groups. Browse vetted
          hospitality, concierge, warehouse, care, and tech agencies across the
          UK, reviewed by real workers and cross-checked with UK Companies
          House.
        </p>

        {/* Primary CTA */}
        <Btn btnText="Search Agencies" icon={<Search />} />

        {/* Agency stats */}
        <div className="mt-14 flex max-w-2xl flex-wrap items-center justify-center gap-3">
          {HERO_CATEGORIES.map((category) => (
            <div
              key={category.label}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pr-2 pl-4 text-xs text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:text-[13px]"
            >
              <span>{category.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${category.badgeClassName}`}
              >
                {category.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default HeroSection;
