import { MapPin, ArrowUpRight } from 'lucide-react';
import { STORES } from '@/constants';
import Reveal from './Reveal';
import WhatsApp from './icons/WhatsApp';

export default function StoresSection() {
  return (
    <section
      id="lojas"
      className="relative py-16 sm:py-24 scroll-mt-20 bg-brand-soft"
      aria-labelledby="lojas-title"
    >
      <span
        aria-hidden
        className="absolute inset-0 bg-halftone opacity-70 pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-brand-primary-strong">
            Nossas lojas
          </div>
          <h2
            id="lojas-title"
            className="mt-2 font-display font-extrabold text-3xl sm:text-5xl leading-[0.95]"
          >
            Onde nos <span className="text-brand-primary-strong">encontrar.</span>
          </h2>
          <p className="mt-3 text-brand-black/70 max-w-xl">
            Duas casas Padrinhos em Brasília. Escolha a mais perto e peça pelo iFood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {STORES.map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <article className="h-full rounded-[28px] bg-white border border-brand-border hover:border-brand-primary transition shadow-card p-6 sm:p-8 flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-pink-soft text-brand-primary-strong shrink-0">
                    <MapPin className="w-6 h-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm text-brand-black/70 leading-relaxed">
                      {s.address}
                    </p>
                  </div>
                </div>
                <div className="mt-auto pt-6 flex flex-wrap gap-3">
                  <a
                    href={s.ifoodUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn-pop btn-pink text-sm"
                    aria-label={`Pedir no iFood — ${s.name}`}
                  >
                    <span className="lbl">Pedir no iFood</span>
                    <ArrowUpRight className="w-4 h-4 text-white" aria-hidden />
                  </a>
                  <a
                    href={s.whatsappUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn-pop btn-ghost text-sm"
                    aria-label={`Falar no WhatsApp — ${s.name}`}
                  >
                    <WhatsApp className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
