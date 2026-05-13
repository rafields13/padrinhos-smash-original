import { ArrowRight } from 'lucide-react';
import logoPadrinhos from '@/assets/logo-padrinhos.png';
import OrderDropdown from './OrderDropdown';

export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative py-20 sm:py-28">
      <span
        aria-hidden
        className="blob absolute top-10 left-10 w-80 h-80 rounded-full"
        style={{ background: 'var(--brand-pink-soft)' }}
      />
      <span
        aria-hidden
        className="blob absolute bottom-0 right-0 w-96 h-96 rounded-full"
        style={{ background: 'var(--brand-primary)' }}
      />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <img
          src={logoPadrinhos}
          alt=""
          aria-hidden
          className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full ring-2 ring-brand-black"
        />
        <h2
          id="cta-title"
          className="mt-6 font-display font-extrabold text-5xl sm:text-7xl leading-[0.92]"
        >
          Bateu a <span className="squiggle text-brand-primary-strong">fome?</span>
        </h2>
        <p className="mt-5 text-base sm:text-lg text-brand-black/75 max-w-2xl mx-auto text-pretty">
          Escolha seu smash, monte seu combo e peça agora pelo cardápio online.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <OrderDropdown variant="pink" label="Pedir agora" align="left" />
          <a href="#mais-pedidos" className="btn-pop btn-dark text-base">
            Ver cardápio <ArrowRight className="w-5 h-5" aria-hidden />
          </a>
        </div>
        <div className="mt-6 text-sm text-brand-muted">
          Atendimento até 22h30 · Sem pedido mínimo
        </div>
      </div>
    </section>
  );
}
