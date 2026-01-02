import { useState } from 'react';
import logo from '../assets/logotipo_sienna.png';

type HeaderProps = {
  theme: 'light' | 'dark';
};

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Inicio', href: '#inicio' },
  { label: 'Contato', href: '#contato' },
];

function Header({ theme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const textClass = 'text-primary';
  const hoverClass = 'hover:text-secondary';

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-lg"
    >
      <div
        className={`relative mx-auto flex max-w-6xl items-center justify-between px-4 py-4 font-semibold md:grid md:grid-cols-[auto,1fr,auto] md:px-6 md:py-5 ${textClass}`}
      >
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo} alt="Sienna Advogados" className="h-10 w-auto md:h-14" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center justify-center gap-8 text-lg md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors ${hoverClass}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div aria-hidden className="hidden h-12 w-12 md:block" />

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg transition hover:bg-primary/10 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="border-t border-white/30 bg-white/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col px-4 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-lg font-medium transition-colors hover:bg-primary/5 ${textClass}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
