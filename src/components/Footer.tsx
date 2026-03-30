import type { Translations } from "@/i18n/types";

interface FooterProps {
  footer: Translations["footer"];
}

export default function Footer({ footer }: FooterProps) {
  return (
    <footer className="bg-[var(--color-primary)] text-blue-200 py-8 px-6 mt-auto">
      <div className="max-w-5xl mx-auto text-center text-sm">
        <p>{footer.copyright}</p>
      </div>
    </footer>
  );
}
