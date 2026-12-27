import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/loftData';
import { LoftImage } from './LoftImage';

interface HeroProps {
  onExplorePigeons: () => void;
  onContactUs: () => void;
}

export function Hero({ onExplorePigeons, onContactUs }: HeroProps) {
  return (
    <section
      id="home"
      className="relative w-full min-h-[88svh] lg:min-h-[92svh] flex items-end bg-[#1C1C1B] overflow-hidden"
    >
      <LoftImage
        src={HERO_IMAGE}
        alt="Flock of racing pigeons soaring over a modern cedar and charcoal-black pigeon loft at golden hour"
        fallbackLabel="Pigeon Loft"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#1C1C1B]/45 to-[#1C1C1B]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141413]/75 via-[#1C1C1B]/25 to-transparent"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#E8DFD5] mb-4">
            Heritage Breeding &amp; Racing Sanctuary
          </p>
          <h1 className="font-display text-white font-medium tracking-tight leading-[1.08] text-[clamp(2.5rem,5vw,4.25rem)] text-balance">
            Welcome to Our Pigeon Loft
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-white/88 leading-relaxed max-w-xl">
            Passion, Quality &amp; Excellence in the World of Pigeons.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplorePigeons}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#1C1C1B] text-sm font-medium hover:bg-[#F5F4F1] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1C1B] focus-visible:ring-white"
            >
              <span>Explore Our Pigeons</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/60 text-white text-sm font-medium hover:bg-white/12 hover:border-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1C1B] focus-visible:ring-white"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
