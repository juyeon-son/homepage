import type { Translations } from "@/i18n/types";

interface ContactProps {
  contact: Translations["contact"];
}

export default function Contact({ contact }: ContactProps) {
  return (
    <section id="contact" className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">
          {contact.heading}
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">{contact.labInfo}</h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-[var(--color-text-secondary)]">
                    {contact.affiliation}
                  </dt>
                  <dd className="font-medium">{contact.affiliationValue}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">
                    {contact.email}
                  </dt>
                  <dd className="font-medium">
                    <a
                      href="mailto:keepfree@hanyang.ac.kr"
                      className="text-[var(--color-primary)] hover:underline"
                    >
                      keepfree@hanyang.ac.kr
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">
                    {contact.phone}
                  </dt>
                  <dd className="font-medium">02-2220-0772</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-secondary)]">
                    {contact.fax}
                  </dt>
                  <dd className="font-medium">02-2220-0725</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">
                {contact.directions}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
                {contact.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
