import { Flame, ArrowUpRight } from 'lucide-react';
import { ORDER_URL } from '@/constants';
import bigSmequi from '@/assets/big-smequi.png';
import logoPadrinhos from '@/assets/logo-padrinhos.png';

export default function PromoSection() {
  return (
    <section aria-labelledby="promo-title" className="relative py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[40px] border-2 border-brand-black bg-brand-black text-white shadow-card">
          <span aria-hidden className="absolute inset-0 bg-halftone-dark opacity-90" />
          <img
            src={logoPadrinhos}
            alt=""
            aria-hidden
            className="absolute -left-10 -bottom-10 w-56 sm:w-72 opacity-30 rotate-[-14deg]"
          />
          <img
            src={logoPadrinhos}
            alt=""
            aria-hidden
            className="absolute -right-12 top-6 w-32 opacity-20 rotate-[18deg]"
          />

          <div className="relative grid lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14 items-center">
            <div className="lg:col-span-7">
              <span
                className="chip"
                style={{
                  background: 'var(--brand-primary)',
                  color: 'white',
                  borderColor: 'transparent',
                }}
              >
                <Flame className="w-3.5 h-3.5" aria-hidden /> Promo da semana
              </span>
              <h2
                id="promo-title"
                className="mt-4 font-display font-extrabold text-4xl sm:text-6xl leading-[0.95]"
              >
                Só nas terças:
                <br />
                <span style={{ color: 'var(--brand-primary)' }}>Big Smequi.</span>
              </h2>
              <p className="mt-5 text-white/80 max-w-xl text-pretty">
                Nossa versão do hambúrguer mais famoso do mundo, com aquele toque Padrinhos. Smash duplo, cheddar derretido na chapa e molho da casa.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={ORDER_URL} target="_blank" rel="noopener" className="btn-pop btn-pink">
                  <span className="lbl">Pedir o Big Smequi</span>{' '}
                  <ArrowUpRight className="w-4 h-4 text-white" aria-hidden />
                </a>
                <div className="text-sm text-white/70">Disponível toda terça, das 18h às 22h30.</div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative max-w-md mx-auto">
                <div
                  className="absolute -inset-6 rounded-full"
                  style={{
                    background:
                      'radial-gradient(closest-side, var(--brand-primary) 0%, transparent 70%)',
                    opacity: 0.7,
                    filter: 'blur(2px)',
                  }}
                  aria-hidden
                />
                <div className="relative aspect-square rounded-[36px] overflow-hidden border-2 border-white/15">
                  <img
                    src={bigSmequi}
                    alt="Big Smequi — smash duplo com cheddar derretido"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white text-brand-black rounded-2xl border-2 border-brand-black px-4 py-3 font-display font-extrabold shadow-card rotate-[6deg]">
                  <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold">
                    terça-feira
                  </div>
                  <div className="text-xl leading-tight">R$ 39,00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
