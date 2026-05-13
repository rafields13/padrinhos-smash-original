import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Check, Flame, ArrowRight, type LucideIcon } from 'lucide-react';
import larica from '@/assets/larica.png';
import logoPadrinhos from '@/assets/logo-padrinhos.png';
import { getOpenStatus } from '@/lib/openStatus';
import OrderDropdown from './OrderDropdown';

const MARQUEE_ITEMS = [
  'Smash na chapa',
  '★',
  'Sem pedido mínimo',
  '★',
  'Combos completos',
  '★',
  'Molhos da casa',
  '★',
  'Entrega prática',
  '★',
  'Aberto até 22h30',
  '★',
];

interface HeroBadge {
  Icon: LucideIcon;
  text: string;
}

const HERO_BADGES: HeroBadge[] = [
  { Icon: Clock, text: 'Aberto até 22h30' },
  { Icon: Check, text: 'Sem pedido mínimo' },
  { Icon: Flame, text: 'Combos e smash burgers' },
];

export default function Hero() {
  const rm = useReducedMotion();
  const [status, setStatus] = useState(() => getOpenStatus());

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="inicio" className="relative overflow-hidden" aria-labelledby="hero-title">
      <span
        aria-hidden
        className="blob absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full"
        style={{ background: 'var(--brand-primary)' }}
      />
      <span
        aria-hidden
        className="blob absolute -bottom-40 right-[-120px] w-[520px] h-[520px] rounded-full"
        style={{ background: 'var(--brand-pink-soft)' }}
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-halftone opacity-60 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 relative z-10">
            <motion.div
              initial={rm ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="chip"
                style={
                  status.isOpen
                    ? undefined
                    : {
                        background: '#F3F4F6',
                        color: '#374151',
                        borderColor: '#E5E7EB',
                      }
                }
                aria-live="polite"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: status.isOpen
                      ? 'var(--brand-success)'
                      : 'var(--brand-muted)',
                  }}
                  aria-hidden
                />
                {status.label}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={rm ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 font-display font-extrabold text-[44px] sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
            >
              Smash de verdade,
              <br />
              <span className="squiggle text-brand-primary-strong">sem frescura.</span>
            </motion.h1>

            <motion.p
              initial={rm ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-brand-black/80 max-w-xl text-pretty"
            >
              Burgers prensados na chapa, queijo derretido, molhos da casa e combos feitos para matar a fome com respeito.
            </motion.p>

            <motion.div
              initial={rm ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <OrderDropdown variant="pink" align="left" />
              <a href="#mais-pedidos" className="btn-pop btn-ghost">
                Ver cardápio <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </motion.div>

            <motion.ul
              initial={rm ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {HERO_BADGES.map(({ Icon, text }) => (
                <li
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-border px-3.5 py-2 text-sm font-medium shadow-sm"
                >
                  <Icon className="w-4 h-4 text-brand-primary-strong" aria-hidden /> {text}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative max-w-[560px] mx-auto">
              <motion.div
                initial={rm ? false : { opacity: 0, scale: 0.94, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ duration: 0.7 }}
                className="absolute -left-4 sm:-left-8 top-6 w-44 sm:w-56 aspect-[3/4] rounded-3xl border-2 border-brand-black overflow-hidden shadow-card"
                style={{ background: 'var(--brand-primary)' }}
                aria-hidden
              >
                <span className="absolute inset-0 bg-halftone-dark" />
                <img
                  src={logoPadrinhos}
                  alt=""
                  className="absolute -right-6 -top-6 w-32 sm:w-40 rotate-12 opacity-95"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white font-display font-extrabold leading-[0.9] text-2xl sm:text-3xl">
                  Smash
                  <br />
                  na
                  <br />
                  chapa.
                </div>
              </motion.div>

              <motion.div
                initial={rm ? false : { opacity: 0, y: 24, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative ml-auto w-[78%] sm:w-[72%] aspect-square rounded-[40px] border-2 border-brand-black overflow-hidden shadow-card"
                style={{ background: 'var(--brand-soft)' }}
              >
                <span aria-hidden className="absolute inset-0 bg-halftone" />
                <img
                  src={larica}
                  alt="Hambúrguer smash com cheddar, cebola caramelizada e molho da casa"
                  className="absolute inset-0 w-full h-full object-cover"
                  width={560}
                  height={560}
                />
              </motion.div>

              <motion.div
                initial={rm ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4,
                  type: 'spring',
                  stiffness: 220,
                  damping: 14,
                }}
                className="absolute -bottom-4 left-2 sm:left-12 z-20"
                aria-hidden
              >
                <div className="relative inline-block">
                  <div className="bg-white rounded-2xl border-2 border-brand-black px-4 py-3 shadow-card flex items-center gap-3">
                    <img
                      src={logoPadrinhos}
                      alt=""
                      className="w-10 h-10 rounded-full ring-2 ring-brand-black"
                    />
                    <div className="leading-tight">
                      <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold">
                        a partir de
                      </div>
                      <div className="font-display text-xl font-extrabold">R$ 39,00</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={rm ? false : { opacity: 0, scale: 0.6, rotate: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 8 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5,
                  type: 'spring',
                  stiffness: 220,
                  damping: 14,
                }}
                className="absolute -top-3 right-2 sm:-top-5 sm:right-6 z-20"
                aria-hidden
              >
                <div className="bg-brand-black text-white rounded-2xl border-2 border-brand-black px-3.5 py-2 shadow-card font-display font-extrabold flex items-center gap-2">
                  <Flame className="w-4 h-4 text-brand-cheddar" aria-hidden /> 100% chapa
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-brand-black text-white border-y-2 border-brand-black overflow-hidden">
        <div className="marquee-track inline-flex whitespace-nowrap py-3 sm:py-4 font-display font-extrabold uppercase tracking-tight text-xl sm:text-2xl">
          {Array.from({ length: 2 }).map((_, j) => (
            <span
              key={j}
              className="inline-flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10"
            >
              {MARQUEE_ITEMS.map((t, i) => (
                <span key={`${j}-${i}`} className="inline-flex items-center gap-6 sm:gap-10">
                  <span className={t === '★' ? 'text-brand-primary' : ''}>{t}</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
