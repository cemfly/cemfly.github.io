'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

// The drawer is rendered into <body> through a portal: the glass header uses
// backdrop-filter, which would otherwise trap position:fixed children inside it.
export default function MobileMenu({ children, top, openLabel, closeLabel }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={openLabel} aria-expanded={open} className="btn-secondary">
        <Menu className="size-[18px]" strokeWidth={1.75} />
      </button>

      {mounted &&
        createPortal(
          <div className="md:hidden">
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className={`fixed inset-0 z-40 bg-black/25 transition-opacity duration-300 ${
                open ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
            <aside
              inert={!open}
              className={`glass fixed bottom-3 left-3 top-3 z-50 w-[284px] overflow-hidden rounded-[30px] transition-transform duration-300 ease-out ${
                open ? 'translate-x-0' : '-translate-x-[110%]'
              }`}
            >
              <div className="no-scrollbar h-full overflow-y-auto px-3.5 py-7">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={closeLabel}
                  className="btn-secondary absolute right-3 top-3 z-10"
                >
                  <X className="size-[18px]" strokeWidth={1.75} />
                </button>
                {top}
                {children}
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
