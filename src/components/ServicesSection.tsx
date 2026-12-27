import { LOFT_SERVICES } from '../data/loftData';

interface ServicesSectionProps {
  onRequestService: (topic: string) => void;
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#1C1C1B] text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#D6C3B0] mb-3">Services</p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-tight leading-[1.12] text-white text-balance">
            Practical expertise for breeders, flyers, and new lofts
          </h2>
          <p className="mt-4 text-base text-white/75 leading-relaxed">
            Whether you are selecting your first foundation pair or planning an airy modern timber
            aviary, we share methods shaped by years of hands-on loft keeping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {LOFT_SERVICES.map((service) => (
            <div
              key={service.index}
              className="rounded-2xl bg-[#262523] border border-white/10 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#7A5C43]/70"
            >
              <div>
                <p className="font-display text-lg text-[#D6C3B0] tabular-nums">
                  {service.index}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
                  {service.summary}
                </p>
                <p className="mt-5 text-xs text-white/60 leading-relaxed">
                  {service.deliverables.join('  ·  ')}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onRequestService(service.title)}
                  className="text-sm font-medium text-[#E8DFD5] hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Discuss this service
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
