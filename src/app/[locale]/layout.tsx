import type { Metadata } from "next";
import { locales, getTranslations, isValidLocale } from "@/i18n";
import type { Locale } from "@/i18n";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(isValidLocale(locale) ? locale : "ko");
  return {
    title: t.meta.title,
    description: t.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale === "zh" ? "zh-CN" : locale;

  return (
    <div lang={lang}>
      {children}
    </div>
  );
}
