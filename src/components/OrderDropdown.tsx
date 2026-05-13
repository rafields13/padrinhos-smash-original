import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ORDER_LINKS, STORES } from '@/constants';

type Variant = 'pink' | 'dark' | 'ghost';

interface OrderDropdownProps {
  variant?: Variant;
  size?: 'sm' | 'md';
  label?: string;
  align?: 'left' | 'right';
  className?: string;
}

const variantClass: Record<Variant, string> = {
  pink: 'btn-pink',
  dark: 'btn-dark',
  ghost: 'btn-ghost',
};

const chevronColor: Record<Variant, string> = {
  pink: 'text-white',
  dark: 'text-white',
  ghost: 'text-brand-black',
};

export default function OrderDropdown({
  variant = 'pink',
  size = 'md',
  label = 'Pedir agora',
  align = 'left',
  className = '',
}: OrderDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={wrapperRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`btn-pop ${variantClass[variant]} ${size === 'sm' ? 'text-sm' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="lbl">{label}</span>
        <ChevronDown
          aria-hidden
          className={`w-4 h-4 ${chevronColor[variant]} transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            role="menu"
            className={`absolute z-50 top-full mt-2 min-w-[260px] rounded-2xl bg-white border-2 border-brand-black shadow-card overflow-hidden ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            <a
              href={ORDER_LINKS.anotaai}
              target="_blank"
              rel="noopener"
              role="menuitem"
              onClick={close}
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-brand-black hover:bg-brand-pink-soft focus-visible:bg-brand-pink-soft transition"
            >
              <span>Pedir no Anota.ai</span>
              <ArrowUpRight className="w-4 h-4 text-brand-primary-strong" aria-hidden />
            </a>
            <div className="h-px bg-brand-border" role="separator" />
            {STORES.map((s) => (
              <a
                key={s.id}
                href={s.ifoodUrl}
                target="_blank"
                rel="noopener"
                role="menuitem"
                onClick={close}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-brand-black hover:bg-brand-pink-soft focus-visible:bg-brand-pink-soft transition"
              >
                <span>iFood · {s.name}</span>
                <ArrowUpRight className="w-4 h-4 text-brand-primary-strong" aria-hidden />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
