import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/constants';
import logoPadrinhos from '@/assets/logo-padrinhos.png';
import OrderDropdown from './OrderDropdown';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 ${scrolled ? 'header-glass' : ''}`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 group"
            aria-label="Padrinhos Smash Original — início"
          >
            <span className="relative inline-flex">
              <img
                src={logoPadrinhos}
                alt=""
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full ring-2 ring-brand-black transition-transform duration-300 group-hover:rotate-[-8deg]"
              />
            </span>
            <span className="hidden xs:inline font-display font-extrabold text-base sm:text-lg leading-tight">
              <span className="block">Padrinhos</span>
              <span className="block -mt-1 text-brand-primary-deep text-xs sm:text-sm font-bold tracking-widest">
                SMASH&nbsp;ORIGINAL
              </span>
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 rounded-full text-sm font-semibold text-brand-black hover:bg-brand-pink-soft transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-block">
              <OrderDropdown variant="pink" size="sm" align="right" />
            </div>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-brand-black"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-brand-border bg-brand-white"
        >
          <nav
            aria-label="Navegação móvel"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-semibold hover:bg-brand-pink-soft"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2">
              <OrderDropdown variant="pink" align="left" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
