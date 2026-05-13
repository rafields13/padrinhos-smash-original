import { ArrowUpRight, Flame } from 'lucide-react';
import type { Product } from '@/types';
import { ORDER_URL } from '@/constants';

interface ProductCardProps {
  p: Product;
  objectContain?: boolean;
}

export default function ProductCard({ p, objectContain = false }: ProductCardProps) {
  return (
    <article className="product-card group relative h-full rounded-[28px] bg-white border border-brand-border hover:border-brand-primary transition shadow-card overflow-hidden flex flex-col">
      <div className="p-3 sm:p-4">
        <div className={`plate ${objectContain ? 'plate-contain' : ''}`}>
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            decoding="async"
            width={400}
            height={400}
          />
          {p.tag && (
            <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 bg-brand-black text-white text-[11px] font-bold uppercase tracking-wider rounded-full px-2.5 py-1 border-2 border-brand-black">
              <Flame className="w-3 h-3 text-brand-cheddar" aria-hidden /> {p.tag}
            </span>
          )}
        </div>
      </div>
      <div className="px-5 pb-5 pt-1 flex-1 flex flex-col">
        <h3 className="font-display font-extrabold text-xl text-brand-black">{p.name}</h3>
        <p className="mt-1.5 text-sm text-brand-black/70 leading-relaxed text-pretty">{p.desc}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4 border-t border-brand-border">
          <div>
            <div className="text-[11px] uppercase font-semibold tracking-widest text-brand-muted">
              Preço
            </div>
            <div className="font-display font-extrabold text-lg leading-none">{p.price}</div>
          </div>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-black text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 border-2 border-brand-black hover:bg-brand-primary-deep transition"
            aria-label={`Pedir ${p.name} no Anota.ai`}
          >
            Pedir <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
