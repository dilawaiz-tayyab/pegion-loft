export type BreedCategory = 'all' | 'performance' | 'fancy' | 'breeding';

export interface PigeonBreed {
  id: string;
  name: string;
  category: Exclude<BreedCategory, 'all'>;
  categoryLabel: string;
  origin: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  imageHoverClassName?: string;
  traits: {
    label: string;
    value: string;
  }[];
  careNotes: string[];
  temperament: string;
  plumage: string;
  availability: string;
}

export type GalleryCategory = 'all' | 'loft' | 'flying';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  location: string;
  image: string;
  imageAlt: string;
  spanClass: string;
  aspectClass: string;
  imageClassName?: string;
}

export interface LoftService {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

import heroImage from '../assets/images/hero_pigeon_loft_1798309780810.jpg';
import aboutImage from '../assets/images/about_modern_loft_1798309779624.jpg';
import racingImage from '../assets/images/breed_racing_pigeon_1798309780359.jpg';
import fancyImage from '../assets/images/breed_fancy_pigeon_1798309780206.jpg';
import homingImage from '../assets/images/breed_homing_pigeon_1798309779948.jpg';
import highflyerImage from '../assets/images/breed_highflyer_pigeon_1798309781966.jpg';

export const HERO_IMAGE = heroImage;
export const ABOUT_IMAGE = aboutImage;
export const RACING_IMAGE = racingImage;
export const FANCY_IMAGE = fancyImage;
export const HOMING_IMAGE = homingImage;
export const HIGHFLYER_IMAGE = highflyerImage;

export const PIGEON_BREEDS: PigeonBreed[] = [
  {
    id: 'racing-pigeons',
    name: 'Racing Pigeons',
    category: 'performance',
    categoryLabel: 'Performance',
    origin: 'Belgian & Dutch Lines',
    shortDescription:
      'Aerodynamic athletes bred for speed, crisp wing propulsion, and reliable navigation across middle- and long-distance courses.',
    fullDescription:
      'Our Racing Pigeons combine disciplined Belgian sprint bloodlines with resilient Dutch endurance families. Every bird is evaluated on keel balance, silky feather quality, supple musculature, and eye clarity before entering our training loft. We prioritize steady weekly conditioning over burnout so birds peak calmly through race season.',
    image: RACING_IMAGE,
    imageAlt: 'Champion blue-bar racing pigeon standing in profile on a weathered dark oak perch',
    traits: [
      { label: 'Range', value: '150–700 km' },
      { label: 'Build', value: 'Pear-shaped, compact' },
      { label: 'Wing', value: 'Strong 10-flight spread' },
      { label: 'Peak Speed', value: '75–95 km/h' },
    ],
    careNotes: [
      'Balanced grain rotation with higher barley early in the week and energy seeds before basketing.',
      'Dry, draft-free louver ventilation to protect respiratory pathways year-round.',
      'Consistent morning and dusk loft exercise paired with clean mineral grit.',
    ],
    temperament: 'Alert, focused, and quick to trap',
    plumage: 'Blue bar, blue checker, and dark slate',
    availability: 'Young birds & proven pairings by inquiry',
  },
  {
    id: 'fancy-pigeons',
    name: 'Fancy Pigeons',
    category: 'fancy',
    categoryLabel: 'Ornamental',
    origin: 'Heritage Show Strains',
    shortDescription:
      'Graceful exhibition birds prized for sculpted tail symmetry, velvety plumage, and calm carriage inside courtyard aviaries.',
    fullDescription:
      'Selected for poise and sculptural beauty, our Fancy Pigeons include classic Fantail and ornamental lines reared for show standards and tranquil private collections. Each bird receives gentle daily handling so it displays naturally with upright posture, crisp feather definition, and relaxed temperament.',
    image: FANCY_IMAGE,
    imageAlt: 'Pure-white fantail fancy pigeon displaying sculpted tail feathers on natural limestone',
    traits: [
      { label: 'Focus', value: 'Show & aviary display' },
      { label: 'Carriage', value: 'Upright, balanced' },
      { label: 'Feather Count', value: '30–40 tail feathers' },
      { label: 'Housing', value: 'Sheltered dry aviary' },
    ],
    careNotes: [
      'Low, wide landing ledges protect long display feathers from premature wear.',
      'Weekly tepid bathing trays keep white plumage luminous without harsh products.',
      'Fine-seed nutrition blended for feather sheen and steady year-round condition.',
    ],
    temperament: 'Gentle, social, and calm around handlers',
    plumage: 'Pure white, silver lace, and soft pearl',
    availability: 'Matched pairs available seasonally',
  },
  {
    id: 'homing-pigeons',
    name: 'Homing Pigeons',
    category: 'performance',
    categoryLabel: 'Navigation',
    origin: 'Classic Working Loft',
    shortDescription:
      'Dependable, keen-eyed navigators known for deep loft loyalty, weather resilience, and effortless return flights over open terrain.',
    fullDescription:
      'Bred for steady orientation rather than short bursts alone, our Homing Pigeons excel in cross-country releases, club events, and ceremonial flyovers. They are raised on elevated timber trap boards with broad valley sightlines to encourage sharp spatial memory and confident landing habits.',
    image: HOMING_IMAGE,
    imageAlt: 'Dark-checkered homing pigeon poised on a cedarwood loft landing trap board at dawn',
    traits: [
      { label: 'Instinct', value: 'Strong magnetic & visual' },
      { label: 'Endurance', value: 'All-weather flyers' },
      { label: 'Trap Habit', value: 'Immediate entry' },
      { label: 'Lifespan', value: '12–15 years' },
    ],
    careNotes: [
      'Graduated toss distances starting at 5 km to build reliable landmarks around the loft.',
      'Unobstructed landing board painted in calm natural tones for swift visual lock.',
      'Fresh electrolyte water offered after extended flights or warm afternoon sessions.',
    ],
    temperament: 'Composed, territorial, and deeply loyal',
    plumage: 'Dark checker, bronze-grey, and mealy',
    availability: 'Kits and mated pairs available',
  },
  {
    id: 'highflyer-pigeons',
    name: 'Highflyer Pigeons',
    category: 'performance',
    categoryLabel: 'Altitude',
    origin: 'Traditional Sky Lines',
    shortDescription:
      'Poetic, broad-winged climbers capable of ascending in cohesive circles until they glide calmly at soaring heights.',
    fullDescription:
      'Our Highflyer Pigeons are cultivated for sustained altitude, disciplined kit cohesion, and effortless thermal gliding. Watching a disciplined team climb steadily into pale morning skies remains one of the quietest joys of traditional pigeon keeping. We select for clean wing beats, deep chest capacity, and calm evening settling.',
    image: HIGHFLYER_IMAGE,
    imageAlt: 'White-and-slate highflyer pigeon climbing with wings extended against warm morning light',
    traits: [
      { label: 'Flight Style', value: 'Vertical spiral climb' },
      { label: 'Altitude', value: 'High-sky cruising' },
      { label: 'Wing Ratio', value: 'Long, buoyant primaries' },
      { label: 'Session Time', value: '4–8 hours' },
    ],
    careNotes: [
      'Lighter digestible grains support prolonged hovering without weighing down the crop.',
      'Scheduled release windows in crisp morning air minimize mid-day heat stress.',
      'Quiet loft routines encourage calm descending flocks after long flights.',
    ],
    temperament: 'Spirited in air, serene on the perch',
    plumage: 'White-and-slate pied, dove grey, and ash',
    availability: 'Starter flying kits on request',
  },
  {
    id: 'tippler-pigeons',
    name: 'Tippler Pigeons',
    category: 'performance',
    categoryLabel: 'Endurance',
    origin: 'Flying Tippler Heritage',
    shortDescription:
      'Compact endurance specialists bred to fly in tight rhythmic formation for remarkably long stretches above the home loft.',
    fullDescription:
      'Revered by endurance enthusiasts, our Tippler Pigeons embody stamina, discipline, and effortless flock harmony. Rather than dispersing outward, trained kits circle steadily above the loft roof in tight order—a rewarding sight for dedicated fanciers who value quiet precision and timed flock management.',
    image: HERO_IMAGE,
    imageAlt: 'Tight formation of endurance tippler pigeons soaring cleanly above a modern loft at sunset',
    imageClassName: 'object-[51%_33%] scale-[1.55]',
    imageHoverClassName: 'group-hover:scale-[1.64]',
    traits: [
      { label: 'Endurance', value: '10–14+ hours potential' },
      { label: 'Formation', value: 'Tight kit discipline' },
      { label: 'Frame', value: 'Lightweight, muscular' },
      { label: 'Drop Control', value: 'Trained to roof signals' },
    ],
    careNotes: [
      'Consistent feeding clock builds trust between handler and flying team.',
      'Careful conditioning schedule balances barley base with progressive stamina seed.',
      'Dedicated dark-settled resting perches support full overnight recovery.',
    ],
    temperament: 'Steady, synchronized, and responsive',
    plumage: 'Warm grizzle, slate bar, and dun mottles',
    availability: 'Small kits reserved seasonally',
  },
  {
    id: 'breeding-pigeons',
    name: 'Breeding Pigeons',
    category: 'breeding',
    categoryLabel: 'Foundation Stock',
    origin: 'Curated Loft Pedigrees',
    shortDescription:
      'Proven foundation pairs chosen for health, vitality, strong immune heritage, and consistent transmission of breed character.',
    fullDescription:
      'Every strong loft starts in the breeding section. Our foundation birds live in spacious, naturally lit oak nest boxes with slatted cedar floors that stay dry and clean year-round. We maintain clear pedigree records across multiple generations, focusing on constitutional vigor, eye vitality, fertility, and calm parenting instincts.',
    image: ABOUT_IMAGE,
    imageAlt: 'Calm blue-bar breeding pigeons resting inside a sunlit modern cedar and oak loft',
    imageClassName: 'object-[46%_47%] scale-[1.45]',
    imageHoverClassName: 'group-hover:scale-[1.54]',
    traits: [
      { label: 'Selection', value: 'Multi-generation records' },
      { label: 'Housing', value: 'Individual oak nest boxes' },
      { label: 'Health Screen', value: 'Routine loft wellness' },
      { label: 'Parenting', value: 'Proven feeders & brooders' },
    ],
    careNotes: [
      'Seasonal mineral blocks, crushed oyster shell, and vitamin-rich greens for strong shells.',
      'Spacious 65 cm nest compartments allow undisturbed brooding and sturdy chick growth.',
      'Full pedigree notes provided with every matched breeding pair.',
    ],
    temperament: 'Protective parents, tranquil in hand',
    plumage: 'Blue bar, checkered, silver, and pearl',
    availability: 'Private pairing consultations open',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-ridge-loft',
    title: 'Golden Hour Over the Ridge Loft',
    category: 'flying',
    categoryLabel: 'Flying Moments',
    caption: 'Our evening racing team executing a clean sweeping pass above the cedar-clad main house.',
    location: 'North Pasture Aviary',
    image: HERO_IMAGE,
    imageAlt: 'Flock of pigeons flying above a modern cedar and black pigeon loft at golden hour',
    spanClass: 'md:col-span-2',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gallery-oak-boxes',
    title: 'Oak Nesting & Louvered Light',
    category: 'loft',
    categoryLabel: 'Loft Designs',
    caption: 'Slatted timber flooring and adjustable glass louvers keep fresh cross-breezes moving silently.',
    location: 'Breeding Wing A',
    image: ABOUT_IMAGE,
    imageAlt: 'Interior of a modern timber and steel pigeon loft with oak nesting boxes and louvers',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'gallery-morning-climb',
    title: 'First Light Ascent',
    category: 'flying',
    categoryLabel: 'Flying Moments',
    caption: 'A young highflyer catching warm dawn thermals as the valley mist clears below.',
    location: 'East Valley Skyway',
    image: HIGHFLYER_IMAGE,
    imageAlt: 'White-and-slate pigeon climbing upward mid-flight against soft sunrise clouds',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-trap-board',
    title: 'Cedar Landing Trap Board',
    category: 'loft',
    categoryLabel: 'Loft Designs',
    caption: 'Weathered trap entry designed for quiet visibility and rapid return landings from open terrain.',
    location: 'South Racing Deck',
    image: HOMING_IMAGE,
    imageAlt: 'Checkered homing pigeon resting on a wooden landing trap board overlooking hills',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-plumage-study',
    title: 'Show Loft Quiet Hour',
    category: 'loft',
    categoryLabel: 'Loft Designs',
    caption: 'Diffused daylight inside the limestone exhibition alcove where ornamental pairs rest.',
    location: 'Courtyard Gallery',
    image: FANCY_IMAGE,
    imageAlt: 'White fantail pigeon perched on pale limestone by a minimalist window',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-sprint-form',
    title: 'Champion Blue-Bar Form',
    category: 'flying',
    categoryLabel: 'Flying Moments',
    caption: 'Resting on seasoned oak after completing a crisp 60-minute morning conditioning flight.',
    location: 'Training Perch',
    image: RACING_IMAGE,
    imageAlt: 'Blue-bar racing pigeon resting in profile on dark oak',
    spanClass: 'md:col-span-2',
    aspectClass: 'aspect-[16/9] md:aspect-[21/9]',
    imageClassName: 'object-[50%_28%]',
  },
];

export const LOFT_SERVICES: LoftService[] = [
  {
    index: '01.',
    title: 'Selective Breeding & Pedigree Pairing',
    summary:
      'Thoughtful pairing plans built around feather silkiness, keel balance, eye vitality, and multi-generation health records.',
    deliverables: ['Matched breeding pairs', 'Lineage documentation', 'Young bird selection'],
  },
  {
    index: '02.',
    title: 'Racing & Endurance Conditioning',
    summary:
      'Calm, progressive loft routines that build aerobic stamina, clean trap discipline, and consistent orientation without overwork.',
    deliverables: ['Weekly grain calendars', 'Distance toss progression', 'Post-flight recovery care'],
  },
  {
    index: '03.',
    title: 'Modern Loft Design Consulting',
    summary:
      'Practical architectural guidance on ventilation geometry, sunlit aviary decks, predator protection, and low-dust slatted floors.',
    deliverables: ['Airflow & louver layouts', 'Timber & box dimensions', 'Trap board placement'],
  },
  {
    index: '04.',
    title: 'Nutrition & Loft Wellness Programs',
    summary:
      'Preventive daily habits covering seasonal grain ratios, mineral grit balance, hygienic water systems, and molting support.',
    deliverables: ['Seasonal feed schedules', 'Mineral & grit rotation', 'Routine quarantine checklists'],
  },
];
