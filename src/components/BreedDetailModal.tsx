import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { PigeonBreed } from '../data/loftData';
import { LoftImage } from './LoftImage';

interface BreedDetailModalProps {
  breed: PigeonBreed | null;
  onClose: () => void;
  onInquire: (breedName: string) => void;
}

export function BreedDetailModal({ breed, onClose, onInquire }: BreedDetailModalProps) {
  useEffect(() => {
    if (!breed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [breed, onClose]);

  if (!breed) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="breed-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141413]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#1C1C1B] shadow-2xl border border-[#E3E1DC]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close breed details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#1C1C1B] border border-[#E3E1DC] hover:bg-[#1C1C1B] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative min-h-[260px] md:min-h-full bg-[#E8E5DF] overflow-hidden">
            <LoftImage
              src={breed.image}
              alt={breed.imageAlt}
              fallbackLabel={breed.name}
              className={`w-full h-full object-cover ${breed.imageClassName ?? 'object-center'}`}
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#66645E]">
              <span>{breed.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{breed.origin}</span>
            </div>

            <h2
              id="breed-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1C1B]"
            >
              {breed.name}
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4E4C47]">
              {breed.fullDescription}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 py-5 border-y border-[#E3E1DC]">
              {breed.traits.map((trait) => (
                <div key={trait.label}>
                  <p className="text-xs text-[#66645E]">{trait.label}</p>
                  <p className="mt-0.5 text-sm font-medium text-[#1C1C1B] tabular-nums">
                    {trait.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#66645E]">Temperament</p>
                <p className="mt-0.5 text-[#292826]">{breed.temperament}</p>
              </div>
              <div>
                <p className="text-xs text-[#66645E]">Plumage</p>
                <p className="mt-0.5 text-[#292826]">{breed.plumage}</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-[#1C1C1B]">Loft Care Notes</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#57554F] list-disc list-inside leading-relaxed">
                {breed.careNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3E1DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#66645E]">{breed.availability}</p>
              <button
                type="button"
                onClick={() => onInquire(breed.name)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C1C1B] text-white text-sm font-medium hover:bg-[#7A5C43] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A5C43]"
              >
                <span>Inquire About This Breed</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
