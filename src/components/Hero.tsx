import type { Translations } from "@/i18n/types";

interface HeroProps {
  hero: Translations["hero"];
}

export default function Hero({ hero }: HeroProps) {
  return (
    <section className="bg-[var(--color-primary)] text-white py-14 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="shrink-0">
          <img
            src="https://humanities.hanyang.ac.kr/documents/141064258/0/6.+%EC%86%90%EC%A3%BC%EC%97%B0%EB%B6%80%EA%B5%90%EC%88%98.jpg/e6417db7-4652-ebea-9d95-f3fa166c949e?t=1761286269430&download=true"
            alt={hero.name}
            className="w-48 h-48 rounded-full object-cover border-4 border-white/30 shadow-lg"
          />
        </div>
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-200 mb-3">
            {hero.affiliation}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{hero.name}</h1>
          <p className="text-xl md:text-2xl font-light text-blue-100 mb-2">
            {hero.title}
          </p>
          <p className="text-base text-blue-200 max-w-2xl mt-4 leading-relaxed">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
}
