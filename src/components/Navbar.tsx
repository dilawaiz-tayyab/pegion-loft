import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Pigeons', href: '#pigeons' },
  { label: 'Loft Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

interface NavbarProps {
  onGetInTouch: () => void;
}

export function Navbar({ onGetInTouch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onGetInTouch();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E3E1DC] text-[#1C1C1B]'
          : 'bg-gradient-to-b from-[#1C1C1B]/65 via-[#1C1C1B]/30 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-xl md:text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] rounded-sm"
        >
          Pigeon Loft
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] rounded-sm ${
                isScrolled
                  ? 'text-[#4D4B46] hover:text-[#1C1C1B] after:bg-[#7A5C43]'
                  : 'text-white/90 hover:text-white after:bg-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className={`px-5 py-2.5 text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A5C43] ${
              isScrolled
                ? 'bg-[#1C1C1B] text-white hover:bg-[#7A5C43]'
                : 'bg-white text-[#1C1C1B] hover:bg-[#F5F4F1]'
            }`}
          >
            Get In Touch
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] ${
            isScrolled || mobileOpen
              ? 'text-[#1C1C1B] hover:bg-[#F5F4F1]'
              : 'text-white hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E3E1DC] text-[#1C1C1B]">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-[#292826] border-b border-[#F1EFEA] last:border-b-0 hover:text-[#7A5C43] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-4 w-full py-3.5 px-6 rounded-full bg-[#1C1C1B] text-white text-sm font-medium hover:bg-[#7A5C43] transition-colors cursor-pointer"
            >
              Get In Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
