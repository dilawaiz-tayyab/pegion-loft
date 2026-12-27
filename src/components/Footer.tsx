export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E3E1DC] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-[#ECEAE5]">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-2xl font-medium tracking-tight text-[#1C1C1B]"
            >
              Pigeon Loft
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#66645E]">
              Dedicated to healthy bloodlines, calm architectural lofts, and timeless craftsmanship
              for pigeon enthusiasts worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="font-medium text-[#1C1C1B] mb-3">Explore</p>
              <ul className="space-y-2 text-[#66645E]">
                <li>
                  <a href="#home" className="hover:text-[#1C1C1B] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#1C1C1B] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#pigeons" className="hover:text-[#1C1C1B] transition-colors">
                    Our Pigeons
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-[#1C1C1B] mb-3">Loft</p>
              <ul className="space-y-2 text-[#66645E]">
                <li>
                  <a href="#gallery" className="hover:text-[#1C1C1B] transition-colors">
                    Loft Gallery
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#1C1C1B] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#1C1C1B] transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-medium text-[#1C1C1B] mb-3">Visiting Hours</p>
              <p className="text-[#66645E] leading-relaxed">
                Tue – Sun
                <br />
                08:00 – 17:30 by appointment
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#66645E]">
          <p>© {year} Pigeon Loft. All rights reserved.</p>
          <p>Passion, Quality &amp; Excellence in the World of Pigeons.</p>
        </div>
      </div>
    </footer>
  );
}
