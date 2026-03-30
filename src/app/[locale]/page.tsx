import { getTranslations, isValidLocale } from "@/i18n";
import type { Locale } from "@/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Career from "@/components/Career";
import Research from "@/components/Research";
import Publications from "@/components/Publications";
import Activities from "@/components/Activities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ko";
  const t = getTranslations(locale);

  return (
    <>
      <Header locale={locale} nav={t.nav} />
      <main>
        <Hero hero={t.hero} />
        <About about={t.about} />
        <Education education={t.education} />
        <Career career={t.career} />
        <Research research={t.research} />
        <Publications publications={t.publications} />
        <Activities activities={t.activities} />
        <Contact contact={t.contact} />
      </main>
      <Footer footer={t.footer} />
    </>
  );
}
