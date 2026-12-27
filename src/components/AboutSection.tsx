import { ABOUT_IMAGE } from '../data/loftData';
import { LoftImage } from './LoftImage';

const PILLARS = [
  {
    title: 'Passion for the Craft',
    description:
      'Every morning begins with quiet observation—listening to wingbeats, tracking flight form, and respecting the bond between fancier and flock.',
  },
  {
    title: 'Decades of Breeding & Care',
    description:
      'Selective pairing, calm daily handling, and methodical conditioning across racing, homing, ornamental, and endurance lineages.',
  },
  {
    title: 'Uncompromising Health Standards',
    description:
      'Dry slatted cedar floors, natural louver cross-ventilation, balanced grain diets, and strict loft hygiene protect every generation.',
  },
];

const LOFT_FACTS = [
  { value: '18+', label: 'Years of selective breeding' },
  { value: '6', label: 'Dedicated pigeon breeds' },
  { value: '24', label: 'Private oak nesting boxes' },
  { value: '365', label: 'Days of natural airflow care' },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#7A5C43] mb-3">About Our Loft</p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-tight leading-[1.12] text-[#1C1C1B] text-balance">
                Stewardship rooted in quiet patience and healthy skies
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#4E4C47] max-w-prose">
                Our Pigeon Loft was built for enthusiasts who value soundness over spectacle. From
                long-distance racers and steadfast homers to sculpted fancy strains, we raise birds
                in clean architectural timber housing designed to mirror the calm rhythms of open
                countryside air.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#E3E1DC] border-t border-b border-[#E3E1DC]">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="font-display text-lg font-medium text-[#1C1C1B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#66645E]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] lg:min-h-[540px] rounded-2xl overflow-hidden bg-[#F5F4F1]">
              <LoftImage
                src={ABOUT_IMAGE}
                alt="Sunlit modern timber and steel pigeon loft with oak nesting boxes and two calm blue-bar pigeons"
                fallbackLabel="Modern Timber Loft"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#E3E1DC] grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {LOFT_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1C1B] tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1.5 text-sm text-[#66645E]">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
