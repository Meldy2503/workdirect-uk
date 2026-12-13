import type { ProcessStep } from "../types/process";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: "Browse Industries",
    description:
      "Start with the sector that interests you. Filter verified agency desks by real time staffing specialisations.",
    image: "/images/process-a.svg",
    imagePosition: "right",
  },
  {
    number: 2,
    title: "Apply your filters",
    description:
      "Narrow your search by location, specialisation, shift patterns, and experience prerequisites.",
    image: "/images/process-b.svg",
    imagePosition: "right",
  },
  {
    number: 3,
    title: "Review agency profiles",
    description:
      "Explore verified statutory filings, GLAA license audits, and real candidate satisfaction ratings.",
    image: "/images/process-c.svg",
    imagePosition: "left",
  },
  {
    number: 4,
    title: "Take the next step",
    description:
      "Contact agencies directly through their verified channels with zero middleman deductions.",
    image: "/images/process-d.svg",
    imagePosition: "left",
  },
];
