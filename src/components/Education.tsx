import type { Translations } from "@/i18n/types";

interface EducationProps {
  education: Translations["education"];
}

export default function Education({ education }: EducationProps) {
  return (
    <section id="education" className="py-12 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {education.heading}
        </h2>
        <div className="space-y-6">
          {education.items.map((edu) => (
            <div
              key={edu.year}
              className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 flex flex-col md:flex-row gap-4"
            >
              <div className="md:w-24 shrink-0">
                <span className="text-sm font-semibold text-[var(--color-primary)]">
                  {edu.year}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">{edu.degree}</h3>
                <p className="text-[var(--color-text-secondary)]">
                  {edu.school}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {edu.department}
                </p>
                {edu.thesis && (
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2 italic">
                    {education.thesisLabel}: {edu.thesis}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
