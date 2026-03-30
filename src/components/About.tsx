import type { Translations } from "@/i18n/types";

interface AboutProps {
  about: Translations["about"];
}

export default function About({ about }: AboutProps) {
  return (
    <section id="about" className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {about.heading}
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-8">
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {about.content}
          </p>
        </div>
      </div>
    </section>
  );
}
