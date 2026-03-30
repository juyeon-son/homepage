import type { Translations } from "@/i18n/types";

interface CareerProps {
  career: Translations["career"];
}

export default function Career({ career }: CareerProps) {
  return (
    <section id="career" className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {career.heading}
        </h2>
        <div className="space-y-4">
          {career.items.map((item, i) => (
            <div
              key={i}
              className={`rounded-xl border p-6 flex flex-col md:flex-row gap-4 ${
                item.current
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-white border-[var(--color-border)] shadow-sm"
              }`}
            >
              <div className="md:w-44 shrink-0">
                <span
                  className={`text-sm font-semibold ${item.current ? "text-blue-200" : "text-[var(--color-primary)]"}`}
                >
                  {item.period}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className={item.current ? "text-blue-100" : "text-[var(--color-text-secondary)]"}>
                  {item.organization}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
