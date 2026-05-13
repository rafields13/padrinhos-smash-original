import { Clock, MapPin, Check, Instagram } from 'lucide-react';
import { NAV_LINKS, INSTAGRAM_URL, WHATSAPP_URL } from '@/constants';
import logoPadrinhos from '@/assets/logo-padrinhos.png';
import WhatsApp from './icons/WhatsApp';
import OrderDropdown from './OrderDropdown';

export default function Footer() {
  return (
    <footer className="relative bg-brand-black text-white" role="contentinfo">
      <span aria-hidden className="absolute inset-0 bg-halftone-dark opacity-70 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={logoPadrinhos}
                alt=""
                className="w-12 h-12 rounded-full ring-2 ring-white"
              />
              <div className="font-display font-extrabold text-xl leading-tight">
                Padrinhos
                <br />
                <span className="text-brand-primary text-sm tracking-widest">
                  SMASH ORIGINAL
                </span>
              </div>
            </div>
            <p className="mt-5 text-white/70 max-w-md text-pretty">
              Smash burgers prensados na chapa, molhos da casa, papas crocantes e combos completos. Pedido fácil pelo Anota.ai.
            </p>
            <div className="mt-6">
              <OrderDropdown variant="pink" size="sm" align="left" />
            </div>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white/60">
              Navegar
            </h3>
            <ul className="mt-4 space-y-2.5 text-white/90">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-brand-primary transition">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white/60">
              Funcionamento
            </h3>
            <ul className="mt-4 space-y-2.5 text-white/90">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-brand-primary" aria-hidden /> Ter a Dom · 18h às 22h30
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-primary" aria-hidden /> Atendimento por delivery e retirada
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5 text-brand-primary" aria-hidden /> Sem pedido mínimo
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 hover:bg-brand-primary hover:border-brand-primary transition"
              >
                <Instagram aria-hidden />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 hover:bg-brand-primary hover:border-brand-primary transition"
              >
                <WhatsApp />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div>
            © {new Date().getFullYear()} Padrinhos Smash Original. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white">
              Política de privacidade
            </a>
            <span aria-hidden>·</span>
            <a href="#" className="hover:text-white">
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
