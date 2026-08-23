import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface MobileNavItem {
  label: string;
  link: string;
  ariaLabel: string;
}

interface MobileNavProps {
  items: MobileNavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close on route change. Adjusting state during render (React's documented
  // pattern for "resetting state when a prop changes") instead of inside a
  // useEffect, so eslint-plugin-react-hooks' set-state-in-effect rule doesn't
  // flag it: https://react.dev/learn/you-might-not-need-an-effect
  const routeSignal = `${location.pathname}${location.hash}`;
  const [prevRouteSignal, setPrevRouteSignal] = useState(routeSignal);
  if (routeSignal !== prevRouteSignal) {
    setPrevRouteSignal(routeSignal);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        /* Stays mounted (and clickable) even while the drawer below is open,
           so its z-index has to stay under the drawer's backdrop/panel
           (z-61/62) - otherwise it sits on top of the drawer's own close
           button and swallows the click. Same z-61/62 tier is used by the
           Products page's filter sheet for the same reason. */
        className="fixed right-6 top-5 z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span className="h-0.5 w-6 bg-ink" />
        <span className="h-0.5 w-6 bg-ink" />
      </button>

      <div
        className={`fixed inset-0 z-[61] bg-ink/40 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-nav-panel"
        className={`fixed right-0 top-0 z-[62] flex h-full w-full max-w-xs transform flex-col gap-2 bg-paper p-8 pt-24 shadow-heavy transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center text-ink"
        >
          <span className="text-2xl leading-none">&times;</span>
        </button>

        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.link}>
                <Link
                  to={item.link}
                  aria-label={item.ariaLabel}
                  className="block border-b border-border py-4 text-lg font-bold text-ink transition-colors hover:text-crimson"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

export default MobileNav;
