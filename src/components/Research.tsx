import type { Translations } from "@/i18n/types";

interface ResearchProps {
  research: Translations["research"];
}

export default function Research({ research }: ResearchProps) {
  return (
    <section id="research" className="py-12 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {research.heading}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {research.items.map((area) => (
            <div
              key={area.title}
              className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6"
            >
              <h3 className="font-semibold text-lg text-[var(--color-primary)] mb-3">
                {area.title}
              </h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
