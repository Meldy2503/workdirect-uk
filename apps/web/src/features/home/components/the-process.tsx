import Image from "next/image";
import Badge from "@/src/components/ui/badge";
import PageWrapper from "@/src/components/ui/page-wrapper";
import { PROCESS_STEPS } from "../data/process-steps";

const TheProcess = () => {
  return (
    <PageWrapper>
      {/* Section Header */}
      <div className="mx-auto flex flex-col justify-center items-center text-center">
        <Badge
          bg="border-[#DCE7FF] bg-[#EEF4FF]"
          colour="text-[#2563EB]"
          text="THE PROCESS"
        />
        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px]">
          Your Search, Made Simpler.
        </h2>
        <p className="mt-3 text-sm w-full sm:w-[70%] lg:w-[50%] leading-relaxed text-slate-500 sm:text-base">
          Everything you need to discover and evaluate verified UK recruitment
          agencies in one place
        </p>
      </div>

      {/* 2x2 Process Cards Grid */}
      <div className="mt-10 sm:mt-20 grid grid-cols-1 gap-x-6 gap-y-3 sm:gap-y-18 lg:grid-cols-2">
        {PROCESS_STEPS.map((step, index) => {
          const smallScreenDirection =
            index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse";
          const largeScreenDirection =
            step.imagePosition === "left"
              ? "lg:flex-row-reverse"
              : "lg:flex-row";

          return (
            <div
              key={step.number}
              className={`relative flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200/80 bg-brand-offwhite p-3 shadow-sm sm:p-7 pr ${smallScreenDirection} ${largeScreenDirection}`}
            >
              {/* Text Content */}
              <div className="flex flex-1 flex-col text-left">
                <span className="text-2xl font-semibold tracking-tight text-slate-400">
                  0{step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0F172A] sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-500 sm:text-sm">
                  {step.description}
                </p>
              </div>

              {/* Phone Mockups */}
              <div className="relative w-[275px] shrink-0 sm:-mt-20 mb-[-30] sm:-mb-15 sm:w-[300px]">
                <Image
                  src={step.image}
                  alt={step.title}
                  width={340}
                  height={340}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
};

export default TheProcess;
