import { Flame, Sparkles, Shield, Truck, type LucideIcon } from 'lucide-react';
import Reveal from './Reveal';

interface Feature {
  Icon: LucideIcon;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  {
    Icon: Flame,
    title: 'Smash na chapa',
    desc: 'Carne fresca prensada a 200°C. Crosta crocante, suculento por dentro.',
  },
  {
    Icon: Sparkles,
    title: 'Molhos da casa',
    desc: 'Maionese secreta, molho Padrinhos e sweet chilli. Tudo feito por aqui.',
  },
  {
    Icon: Shield,
    title: 'Combos completos',
    desc: 'Burger + papas + bebida. Combo certo, sem complicação no pedido.',
  },
  {
    Icon: Truck,
    title: 'Entrega prática',
    desc: 'Peça pelo Anota.ai e acompanhe direitinho até a sua porta.',
  },
];

export default function FeatureStrip() {
  return (
    <section aria-label="Diferenciais" className="relative py-14 sm:py-20 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="h-full rounded-3xl border border-brand-border bg-white p-5 sm:p-6 hover:-translate-y-1 transition shadow-card">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-pink-soft text-brand-primary-strong">
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display font-extrabold text-lg sm:text-xl">{title}</h3>
                <p className="mt-1.5 text-sm text-brand-black/70 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
