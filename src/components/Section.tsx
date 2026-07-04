import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function Section({
  id,
  title,
  subtitle,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[0.35em] text-[#C8A34D]">
            {subtitle}
          </p>

          <h2 className="mt-4 text-4xl text-[#6D1F2A] md:text-5xl">
            {title}
          </h2>

          <div className="mx-auto mt-6 h-px w-24 bg-[#C8A34D]" />

        </div>

        {children}

      </div>
    </section>
  );
}