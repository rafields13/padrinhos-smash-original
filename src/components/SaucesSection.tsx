import type { Product } from '@/types';
import Reveal from './Reveal';
import ProductCard from './ProductCard';
import { SectionHeader } from './ProductSection';

interface SaucesSectionProps {
  items: Product[];
}

export default function SaucesSection({ items }: SaucesSectionProps) {
  return (
    <section
      id="molhos"
      className="relative py-16 sm:py-24 scroll-mt-20 bg-brand-soft"
      aria-labelledby="molhos-title"
    >
      <span aria-hidden className="absolute inset-0 bg-halftone opacity-70 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Molhos e acompanhamentos"
          title={
            <span id="molhos-title">
              Da casa, <span className="text-brand-primary-strong">na medida.</span>
            </span>
          }
          lead="Molhos preparados por aqui, do jeito que combina com nossos smashes e batatas."
        />
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
