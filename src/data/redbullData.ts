export const HERO_VIDEO_URL =
  'https://res.cloudinary.com/gm1xvbvl/video/upload/v1795786286/VidGuy_Screen_Recording_2026-11-27_163014.mp4';

export type DisciplineCategory = 'All' | 'Motorsport' | 'Air & Alpine' | 'Water';

export interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<DisciplineCategory, 'All'>;
  location: string;
  seasonMetric: string;
  summary: string;
  athleteLead: string;
  specs: { label: string; value: string }[];
  featured?: boolean;
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'f1-racing',
    index: '01',
    title: 'Oracle Red Bull Racing',
    category: 'Motorsport',
    location: 'Milton Keynes, United Kingdom',
    seasonMetric: '330+ km/h Top Speed',
    summary:
      'Precision aerodynamics, hybrid power unit calibration, and split-second pit wall strategy across 24 Grand Prix circuits worldwide.',
    athleteLead: 'Max Verstappen & Liam Lawson',
    featured: true,
    specs: [
      { label: 'Peak Downforce', value: '5.5 G' },
      { label: 'Pit Stop Benchmark', value: '1.82 s' },
      { label: 'Power Unit RPM', value: '15,000' },
    ],
  },
  {
    id: 'hangar-flight',
    index: '02',
    title: 'Flying Bulls Aerobatics',
    category: 'Air & Alpine',
    location: 'Salzburg Hangar-7, Austria',
    seasonMetric: '10 G Sustained Pull',
    summary:
      'Inverted formation flight and high-altitude wing-suit descents engineered for precision atmospheric control in shifting mountain currents.',
    athleteLead: 'Dario Costa & Luke Aikins',
    specs: [
      { label: 'Roll Rate', value: '420 °/s' },
      { label: 'Cruise Ceiling', value: '6,500 m' },
      { label: 'Formation Gap', value: '1.5 m' },
    ],
  },
  {
    id: 'cliff-diving',
    index: '03',
    title: 'Cliff Diving World Series',
    category: 'Water',
    location: 'Polignano a Mare, Italy',
    seasonMetric: '27 m Platform Height',
    summary:
      'Pure rotational acrobatics from natural limestone cliffs into open sea swells, reaching entry velocities over 85 km/h in under three seconds.',
    athleteLead: 'Rhiannan Iffland & Constantin Popovici',
    specs: [
      { label: 'Flight Duration', value: '2.6 s' },
      { label: 'Water Impact Speed', value: '85 km/h' },
      { label: 'Deceleration Load', value: '7.2 G' },
    ],
  },
  {
    id: 'rampage-mtb',
    index: '04',
    title: 'Red Bull Rampage Freeride',
    category: 'Air & Alpine',
    location: 'Virgin, Utah',
    seasonMetric: '23 m Canyon Gap',
    summary:
      'Hand-sculpted sandstone ridge lines built by riders and dig crews across sheer desert vertical drops with zero mechanical assistance.',
    athleteLead: 'Brandon Semenuk & Robin Goomes',
    specs: [
      { label: 'Vertical Drop', value: '305 m' },
      { label: 'Suspension Travel', value: '200 mm' },
      { label: 'Max Air Gap', value: '23.4 m' },
    ],
  },
];

export interface DrinkVariant {
  id: string;
  name: string;
  editionLabel: string;
  profile: string;
  description: string;
  canPrimaryColor: string;
  canSecondaryColor: string;
  accentHex: string;
  stats: {
    volume: string;
    caffeine: string;
    sugars: string;
    calories: string;
  };
  keyIngredients: string[];
}

export const DRINK_VARIANTS: DrinkVariant[] = [
  {
    id: 'original',
    name: 'Red Bull Energy Drink',
    editionLabel: 'Classic Silver & Blue',
    profile: 'Crisp Citrus · Effervescent Finish',
    description:
      'The original functional formula trusted by athletes, drivers, and late-night creators across 175 countries since 1987.',
    canPrimaryColor: '#0F2557',
    canSecondaryColor: '#CBD5E1',
    accentHex: '#DB0A40',
    stats: {
      volume: '250 ml',
      caffeine: '80 mg',
      sugars: '27 g',
      calories: '112 kcal',
    },
    keyIngredients: ['80 mg Caffeine', '1,000 mg Taurine', 'B-Group Vitamins (B3, B5, B6, B12)', 'Alpine Water'],
  },
  {
    id: 'sugarfree',
    name: 'Red Bull Sugarfree',
    editionLabel: 'Zero Sugar Formula',
    profile: 'Light Crisp · Clean Finish',
    description:
      'All the functional lift of the classic formula with zero sugars and only 3 kcal per 100 ml for high-output training blocks.',
    canPrimaryColor: '#0284C7',
    canSecondaryColor: '#E2E8F0',
    accentHex: '#38BDF8',
    stats: {
      volume: '250 ml',
      caffeine: '80 mg',
      sugars: '0 g',
      calories: '8 kcal',
    },
    keyIngredients: ['80 mg Caffeine', '0 g Sugars', '1,000 mg Taurine', 'B-Group Vitamins'],
  },
  {
    id: 'red-edition',
    name: 'The Red Edition',
    editionLabel: 'Watermelon',
    profile: 'Fresh Watermelon · Bright Acidity',
    description:
      'Sharp summer watermelon aroma balanced with fine carbonation and full functional energy.',
    canPrimaryColor: '#B91C1C',
    canSecondaryColor: '#DC2626',
    accentHex: '#F87171',
    stats: {
      volume: '250 ml',
      caffeine: '80 mg',
      sugars: '27 g',
      calories: '115 kcal',
    },
    keyIngredients: ['80 mg Caffeine', 'Natural Watermelon Notes', '1,000 mg Taurine', 'Alpine Water'],
  },
  {
    id: 'sea-blue',
    name: 'The Sea Blue Edition',
    editionLabel: 'Juneberry',
    profile: 'Wild Juneberry · Floral Tartness',
    description:
      'Rich wild juneberry fruit depth paired with a crisp mineral sparkle for long track days and travel.',
    canPrimaryColor: '#0369A1',
    canSecondaryColor: '#0EA5E9',
    accentHex: '#7DD3FC',
    stats: {
      volume: '250 ml',
      caffeine: '80 mg',
      sugars: '27 g',
      calories: '114 kcal',
    },
    keyIngredients: ['80 mg Caffeine', 'Juneberry Blend', '1,000 mg Taurine', 'B-Group Vitamins'],
  },
];

export interface GlobalEvent {
  id: string;
  date: string;
  title: string;
  location: string;
  discipline: string;
  attendance: string;
}

export const GLOBAL_EVENTS: GlobalEvent[] = [
  {
    id: 'tokyo-showrun',
    date: 'Mar 28, 2026',
    title: 'Red Bull Showrun Tokyo',
    location: 'Odaiba Waterfront, Japan',
    discipline: 'Motorsport',
    attendance: '45,000 Trackside',
  },
  {
    id: 'erzbergrodeo',
    date: 'May 29, 2026',
    title: 'Red Bull Erzbergrodeo',
    location: 'Eisenerz Iron Giant, Austria',
    discipline: 'Hard Enduro',
    attendance: '1,500 Riders',
  },
  {
    id: 'cliff-polignano',
    date: 'Jun 21, 2026',
    title: 'Cliff Diving World Series Stop',
    location: 'Polignano a Mare, Italy',
    discipline: 'High Diving',
    attendance: '70,000 Coastal',
  },
  {
    id: 'flugtag-zurich',
    date: 'Aug 16, 2026',
    title: 'Red Bull Flugtag Lakefront',
    location: 'Lake Zurich, Switzerland',
    discipline: 'Human-Powered Flight',
    attendance: '40 Flight Teams',
  },
];

export interface AthleteProof {
  name: string;
  role: string;
  organization: string;
  quote: string;
  metric: string;
}

export const ATHLETE_PROOF: AthleteProof[] = [
  {
    name: 'Rhiannan Iffland',
    role: 'Seven-Time World Series Champion',
    organization: 'Red Bull Cliff Diving',
    quote:
      'Standing on a 21-meter limestone ledge leaves zero margin for hesitation. Every rehearsal before takeoff locks in the line you hit three seconds later.',
    metric: '7 Consecutive World Titles · 35+ Event Wins',
  },
  {
    name: 'Dario Costa',
    role: 'Stunt Pilot & World Record Holder',
    organization: 'The Flying Bulls',
    quote:
      'Flying 205 km/h just a meter above asphalt demands total clarity across every frame—the aircraft responds instantaneously to micro-inputs.',
    metric: '2.4 km Twin-Tunnel Flight Record · 420 °/s Roll',
  },
];
