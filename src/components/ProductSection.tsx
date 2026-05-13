import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types';
import { ORDER_URL } from '@/constants';
import Reveal from './Reveal';
import ProductCard from './ProductCard';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
}

export function SectionHeader({ eyebrow, title, lead }: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-brand-primary-strong">
            {eyebrow}
          </div>
        )}
        <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl leading-[0.95]">
          {title}
        </h2>
        {lead && <p className="mt-3 text-brand-black/70 max-w-xl">{lead}</p>}
      </div>
      <a
        href={ORDER_URL}
        target="_blank"
        rel="noopener"
        className="self-start sm:self-end btn-pop btn-ghost text-sm"
      >
        Cardápio completo <ArrowUpRight className="w-4 h-4" aria-hidden />
      </a>
    </div>
  );
}

interface ProductSectionProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  items: Product[];
  cols?: string;
  highlightFirst?: boolean;
}

export default function ProductSection({
  id,
  eyebrow,
  title,
  lead,
  items,
  cols = 'lg:grid-cols-3',
  highlightFirst = false,
}: ProductSectionProps) {
  return (
    <section
      id={id}
      className="relative py-16 sm:py-24 scroll-mt-20"
      aria-labelledby={`${id}-title`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={eyebrow}
          title={<span id={`${id}-title`}>{title}</span>}
          lead={lead}
        />
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-5 sm:gap-6`}>
          {items.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 60}
              className={highlightFirst && i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
