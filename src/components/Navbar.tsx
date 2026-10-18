import { useEffect, useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

const DONATE_URL = 'https://hcb.hackclub.com/donations/start/robomavericks-ftc-team-36739';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#donate', label: 'Support' },
  { href: '#about', label: 'About FTC' },
  { href: '#why', label: 'Why Mavericks' },
  { href: '#team', label: 'The Team' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="absolute inset-0 bg-maverick-500 blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
            <img
              src="/logo-512.png"
              alt="RoboMavericks logo"
              className="relative w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(255,138,0,0.55)]"
            />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">
            Robo<span className="text-gradient-maverick">Mavericks</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-maverick-500 hover:bg-maverick-400 text-white text-sm font-semibold transition-colors"
        >
          <Heart className="w-4 h-4 fill-white" />
          Donate
        </a>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-maverick-500 hover:bg-maverick-400 text-white font-semibold transition-colors"
            >
              <Heart className="w-4 h-4 fill-white" />
              Donate Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
