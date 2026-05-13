import type { Product } from '@/types';
import Reveal from './Reveal';
import ProductCard from './ProductCard';
import { SectionHeader } from './ProductSection';

interface DrinksSectionProps {
  items: Product[];
}

export default function DrinksSection({ items }: DrinksSectionProps) {
  return (
    <section
      id="bebidas"
      className="relative py-16 sm:py-24 scroll-mt-20"
      aria-labelledby="bebidas-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Bebidas"
          title={
            <span id="bebidas-title">
              Pra acompanhar <span className="text-brand-primary-strong">geladinha.</span>
            </span>
          }
          lead="Refrigerantes selecionados — escolha sua versão preferida pra fechar o combo."
        />
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <ProductCard p={p} objectContain />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
