import type { Translations } from "@/i18n/types";

interface ActivitiesProps {
  activities: Translations["activities"];
}

export default function Activities({ activities }: ActivitiesProps) {
  return (
    <section id="activities" className="py-12 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {activities.heading}
        </h2>
        <div className="space-y-4">
          {activities.items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 flex flex-col md:flex-row gap-4"
            >
              <div className="md:w-36 shrink-0">
                <span className="text-sm font-semibold text-[var(--color-primary)]">
                  {item.period}
                </span>
              </div>
              <div>
                <h3 className="font-semibold">{item.role}</h3>
                <p className="text-[var(--color-text-secondary)] text-sm">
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
