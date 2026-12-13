import React from "react";

interface PageWrapperProps {
  children: React.ReactNode;
  bg?: string;
}

const PageWrapper = ({
  children,
  bg = "bg-white",
}: PageWrapperProps) => {
  return (
    <section className={`${bg} w-full py-20 md:py-16`}>
      <div className="mx-auto w-[90%] max-w-7xl">{children}</div>
    </section>
  );
};

export default PageWrapper;
