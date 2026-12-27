import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/loftData';
import { LoftImage } from './LoftImage';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'loft', label: 'Loft Designs' },
  { id: 'flying', label: 'Flying Moments' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, visibleItems.length]);

  const handleFilterChange = (filter: GalleryCategory) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
  };

  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#7A5C43] mb-3">Loft Gallery</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-tight leading-[1.12] text-[#1C1C1B] text-balance">
              Architectural spaces &amp; airborne moments
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F5F4F1] self-start md:self-auto"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5C43] ${
                    isActive
                      ? 'bg-[#1C1C1B] text-white'
                      : 'text-[#4E4C47] hover:text-[#1C1C1B]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => {
            const spanClass =
              activeFilter === 'all' ? item.spanClass : 'md:col-span-1';
            const aspectClass =
              activeFilter === 'all' ? item.aspectClass : 'aspect-[4/3]';

            return (
              <figure
                key={item.id}
                className={`group flex flex-col h-full ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative w-full flex-1 ${aspectClass} rounded-2xl overflow-hidden bg-[#F5F4F1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A5C43]`}
                  aria-label={`Open ${item.title} in gallery viewer`}
                >
                  <LoftImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] ${
                      item.imageClassName ?? 'object-center'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-left text-white">
                    <p className="text-xs text-white/80">
                      {item.categoryLabel}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      {item.location}
                    </p>
                    <p className="mt-1 font-display text-lg sm:text-xl font-medium tracking-tight">
                      {item.title}
                    </p>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#141413]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedIndex(
                    (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/12 text-white hover:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedIndex((selectedIndex + 1) % visibleItems.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/12 text-white hover:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] rounded-2xl overflow-hidden bg-[#1C1C1B]">
              <LoftImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fallbackLabel={selectedItem.title}
                className="w-full h-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-5 text-center max-w-2xl text-white">
              <p className="text-xs text-white/70 tabular-nums">
                {selectedItem.categoryLabel} · {selectedItem.location} ·{' '}
                {selectedIndex + 1} / {visibleItems.length}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
