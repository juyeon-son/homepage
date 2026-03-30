import type { Translations } from "@/i18n/types";

interface PublicationsProps {
  publications: Translations["publications"];
}

export default function Publications({ publications }: PublicationsProps) {
  return (
    <section id="publications" className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {publications.heading}
        </h2>
        <div className="space-y-4">
          {publications.items.map((pub, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 flex flex-col md:flex-row gap-4"
            >
              <div className="md:w-20 shrink-0">
                <span className="text-sm font-semibold text-[var(--color-primary)]">
                  {pub.year}
                </span>
              </div>
              <div>
                <h3 className="font-medium">{pub.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                  {pub.journal}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
