import { HotelInfo, HeroContent, ContentSectionData, PoolSectionData, RoomType, RatePlan, RoomAmenity, WindowView } from '@/types';

export const hotelInfo: HotelInfo = {
  name: "Suncity Hotel & Spa",
  location: "Naftalan",
  fullName: "Sun City Hotel & Spa Naftalan, Naftalan",
  description: "Modern health complex with professional medical services",
  features: [
    "5-story building",
    "95 hotel rooms",
    "Latest medical equipment",
    "Professional staff",
    "Naftalan oil therapy",
    "Physiotherapy procedures"
  ],
  rooms: 95,
  floors: 5,
  services: [
    "Medical treatment",
    "Spa services",
    "Recreation facilities",
    "Professional nursing",
    "Modern technology"
  ],
  distances: {
    baku: 340,
    ganja: 50,
    goran: 20
  }
};

export const heroContent: HeroContent = {
  title: "Suncity Hotel & Spa",
  subtitle: "Naftalan",
  description: "Sun City Hotel & Spa Naftalan, Naftalan",
  headingText: "Heading Text",
  backgroundImage: "/hotel-lobby-bg.jpg"
};

export const contentSectionData: ContentSectionData = {
  title: "İstirahətiniz bizim peşəkarlığımızdır!",
  paragraphs: [
    "Sun City Hotel Spa Naftalan 5 mərtəbəli binada yerləşir və sakit və ya aktiv istirahət üçün lazım olan bütün şəraitləri təmin edir. Otel ən son tibbi və texnoloji avadanlıqlarla təchiz edilib və peşəkar işçi heyəti və tibb bacılarından xidmət göstərir. Bu, müasir sağlamlıq kompleksidir.",
    "Müalicə və sağlamlıq kompleksində müxtəlif kateqoriyalarda 95 otel otağı var. Müalicə əsasən Naftalan yağından istifadə edir və əlavə fizioterapevtik prosedurları əhatə edir. Əsas yerlərə məsafələr: Bakı (Heydar Əliyev Beynəlxalq Hava Limanı) - 340 km, Gəncə Hava Limanı - 50 km, Goran dəmir yolu stansiyası - 20 km."
  ],
  imageSrc: "/hotel-lobby.jpg",
  imageAlt: "Sun City Hotel & Spa Naftalan Lobby",
  stats: {
    rooms: 95,
    floors: 5,
    service: "24/7"
  }
};

export const poolSectionData: PoolSectionData = {
  title: "Sərinləyici və Təmiz Hovuz",
  description: "SunCity Restoranının həyətində yerləşən hovuz, təmiz suyu və müntəzəm baxımı ilə rahatlıq və sərinlik bəxş edir. İstər istirahət, istər isə əyləncə üçün ideal məkan.",
  poolImageSrc: "/pool-image.jpg",
  hotelImageSrc: "/hotel-building.jpg",
  amenities: [
    {
      icon: "restaurant",
      title: "Restoran",
      description: "SunCity Restoranında dadlı yeməklər"
    },
    {
      icon: "relaxation",
      title: "İstirahət",
      description: "Rahat və sakit istirahət məkanları"
    },
    {
      icon: "service",
      title: "Xidmət",
      description: "Peşəkar və keyfiyyətli xidmət"
    }
  ]
};

export const roomTypes: RoomType[] = [
  // SUPERIOR Rooms (3 instances)
  {
    id: 'superior-1',
    name: 'SUPERIOR',
    price: 208,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-1-1.png',
    bedType: 'Twin Beds',
    windowView: 'Garden View',
    hasBalcony: false
  },
  {
    id: 'superior-2',
    name: 'SUPERIOR',
    price: 208,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-1-2.png',
    bedType: 'Twin Beds',
    windowView: 'Garden View',
    hasBalcony: false
  },
  {
    id: 'superior-3',
    name: 'SUPERIOR',
    price: 208,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-1-1.png',
    bedType: 'Twin Beds',
    windowView: 'Garden View',
    hasBalcony: false
  },
  // DELUX QUEEN Rooms (3 instances)
  {
    id: 'delux-queen-1',
    name: 'DELUX QUEEN',
    price: 225,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-2-1.png',
    bedType: 'Queen Bed',
    windowView: 'Garden View',
    hasBalcony: true
  },
  {
    id: 'delux-queen-2',
    name: 'DELUX QUEEN',
    price: 225,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-2-2.png',
    bedType: 'Queen Bed',
    windowView: 'Garden View',
    hasBalcony: true
  },
  {
    id: 'delux-queen-3',
    name: 'DELUX QUEEN',
    price: 225,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-2-1.png',
    bedType: 'Queen Bed',
    windowView: 'Garden View',
    hasBalcony: true
  },
  // TRIPLE ROOM Rooms (3 instances)
  {
    id: 'triple-room-1',
    name: 'TRIPLE ROOM',
    price: 257,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-3-1.png',
    bedType: 'Three Single Beds',
    windowView: 'Garden View',
    hasBalcony: false
  },
  {
    id: 'triple-room-2',
    name: 'TRIPLE ROOM',
    price: 257,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-3-2.png',
    bedType: 'Three Single Beds',
    windowView: 'Garden View',
    hasBalcony: false
  },
  {
    id: 'triple-room-3',
    name: 'TRIPLE ROOM',
    price: 257,
    capacity: 3,
    area: 23,
    roomCount: 1,
    image: '/images/rooms-3-1.png',
    bedType: 'Three Single Beds',
    windowView: 'Garden View',
    hasBalcony: false
  }
];

export const ratePlans: RatePlan[] = [
  {
    id: 'rate-plan-free-checkup',
    name: 'RATE PLAN WITH FREE CHECK-UP',
    price: 208,
    inclusions: {
      fullBoard: true,
      freeCancellation: true,
      paymentOnArrival: true
    },
    services: ['WI-FI', 'Parking', 'Açıq və qapalı hovuzlar', 'Naftalan vannası', 'Parafin terapiyası', 'Physiotherapy', 'Check up'],
    description: 'Comprehensive wellness package with medical check-up included'
  },
  {
    id: 'bed-breakfast',
    name: 'BED AND BREAKFAST',
    price: 208,
    inclusions: {
      fullBoard: false,
      freeCancellation: true,
      paymentOnArrival: true
    },
    services: ['WI-FI', 'Parking'],
    description: 'Basic accommodation with breakfast included'
  }
];

export const roomAmenities: RoomAmenity[] = [
  { id: 'air-conditioner', name: 'Kondisioner', icon: 'snowflake' },
  { id: 'twin-beds', name: 'İki takyataqlı çarpayı', icon: 'bed' },
  { id: 'hair-dryer', name: 'Fen', icon: 'wind' },
  { id: 'tv', name: 'Düz ekranlı televizor', icon: 'tv' },
  { id: 'electronic-locks', name: 'Ələktron kilidlər', icon: 'lock' }
];

export const windowViews: WindowView[] = [
  { id: 'city-view', name: 'Şəhər mənzərəsi', icon: 'building' },
  { id: 'pool-view', name: 'Hovuz mənzərəsi', icon: 'waves' }
];

export const navigationItems = [
  { id: 'home', label: 'Ana Səhifə', href: '/' },
  { id: 'hotel', label: 'Hotel', href: '/hotel' },
  { id: 'rooms', label: 'Otaqlar', href: '/rooms' },
  { id: 'services', label: 'Xidmətlər', href: '/services' },
  { id: 'contact', label: 'Əlaqə', href: '/contact' },
  { id: 'reservation', label: 'Rezervasiya', href: '/reservation' }
];
