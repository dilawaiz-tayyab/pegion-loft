import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PIGEON_BREEDS,
  type BreedCategory,
  type PigeonBreed,
} from '../data/loftData';
import { LoftImage } from './LoftImage';

const FILTER_OPTIONS: { id: BreedCategory; label: string }[] = [
  { id: 'all', label: 'All Breeds' },
  { id: 'performance', label: 'Performance' },
  { id: 'fancy', label: 'Ornamental' },
  { id: 'breeding', label: 'Breeding Stock' },
];

interface BreedsSectionProps {
  onSelectBreed: (breed: PigeonBreed) => void;
}

export function BreedsSection({ onSelectBreed }: BreedsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<BreedCategory>('all');

  const filteredBreeds =
    activeCategory === 'all'
      ? PIGEON_BREEDS
      : PIGEON_BREEDS.filter((breed) => breed.category === activeCategory);

  return (
    <section id="pigeons" className="bg-[#F5F4F1] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#7A5C43] mb-3">Our Pigeons</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-tight leading-[1.12] text-[#1C1C1B] text-balance">
              Carefully cultivated breeds for sky, show, and loft
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter pigeon breeds"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#E8E5DF] self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] ${
                    isActive
                      ? 'bg-[#1C1C1B] text-white'
                      : 'text-[#4E4C47] hover:text-[#1C1C1B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredBreeds.map((breed) => (
            <article
              key={breed.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E3E1DC] flex flex-col transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(28,28,27,0.22)]"
            >
              <button
                type="button"
                onClick={() => onSelectBreed(breed)}
                className="relative block w-full aspect-[4/3] overflow-hidden bg-[#E8E5DF] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A5C43]"
                aria-label={`View details for ${breed.name}`}
              >
                <LoftImage
                  src={breed.image}
                  alt={breed.imageAlt}
                  fallbackLabel={breed.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                    breed.imageClassName ?? 'object-center'
                  } ${breed.imageHoverClassName ?? 'group-hover:scale-[1.04]'}`}
                />
              </button>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#66645E]">
                  <span>{breed.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{breed.origin}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#1C1C1B]">
                  {breed.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#57554F] flex-1">
                  {breed.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-[#ECEAE5] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectBreed(breed)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1C1B] hover:text-[#7A5C43] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] rounded-sm"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#7A5C43] font-medium tabular-nums truncate">
                    {breed.traits[0]?.value}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
