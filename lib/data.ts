import type { Destination, FeaturedTour, Testimonial } from "@/types/travel";

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80";

export const ABOUT_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80";

export const DESTINATIONS: Destination[] = [
  {
    id: "bali-indonesia",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    price: 899,
    rating: 4.8,
    reviewCount: 2461,
    durationDays: 7,
    hotelStars: 4,
    flightIncluded: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Lush rice terraces, ancient water temples, and serene Indian Ocean sunsets.",
    description:
      "Experience the magic of Bali — a tropical paradise known for its stunning beaches, rich culture, emerald rice terraces, and breathtaking volcanic landscapes. From Ubud's artistic heart to Uluwatu's dramatic clifftop temples, every day blends adventure with tranquil relaxation.",
    highlights: [
      "Private sunrise tour of Mount Batur & hot springs",
      "Guided visit to Ulun Danu Beratan & Tanah Lot temples",
      "Ubud rice terraces, monkey forest & traditional cooking class",
      "Full-day snorkeling excursion to Nusa Penida",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Denpasar & Ubud Check-in",
        description:
          "Airport transfer to your boutique jungle resort in Ubud followed by a welcome Balinese dinner.",
      },
      {
        day: 2,
        title: "Tegallalang Terraces & Sacred Temples",
        description:
          "Explore lush rice paddies, Tirta Empul holy spring water temple, and local coffee plantations.",
      },
      {
        day: 3,
        title: "Mount Batur Sunrise Trek",
        description:
          "Early morning volcanic hike with breakfast above the clouds and afternoon spa recovery.",
      },
      {
        day: 4,
        title: "Nusa Penida Island Hopping",
        description:
          "Speedboat to Kelingking Beach, Angel's Billabong, and crystal-clear coral snorkeling.",
      },
      {
        day: 5,
        title: "Seminyak Beach & Sunset Club",
        description:
          "Transfer to the coast for surfing lessons, boutique shopping, and golden-hour ocean views.",
      },
      {
        day: 6,
        title: "Uluwatu Cliff Temple & Kecak Dance",
        description:
          "Watch the iconic sunset fire dance overlooking the Indian Ocean with seafood dinner in Jimbaran.",
      },
      {
        day: 7,
        title: "Leisure Morning & Departure",
        description:
          "Relax by the infinity pool before private transfer back to Ngurah Rai International Airport.",
      },
    ],
    reviews: [
      {
        id: "r-bali-1",
        author: "Olivia Brown",
        initials: "OB",
        date: "2 weeks ago",
        rating: 5,
        comment:
          "Absolutely loved this trip! The places, the food, and the organization were all perfect.",
      },
      {
        id: "r-bali-2",
        author: "Daniel Smith",
        initials: "DS",
        date: "1 month ago",
        rating: 4.8,
        comment:
          "Bali is simply amazing. Our local guide in Ubud made every temple visit unforgettable!",
      },
    ],
  },
  {
    id: "paris-france",
    name: "Paris",
    country: "France",
    region: "Europe",
    price: 1199,
    rating: 4.7,
    reviewCount: 2140,
    durationDays: 5,
    hotelStars: 4,
    flightIncluded: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Iconic boulevards, world-class art museums, and romantic Seine river evenings.",
    description:
      "Discover the timeless charm of Paris — from the sparkling Eiffel Tower and the Louvre's masterpieces to hidden cafés in Montmartre and Le Marais. Enjoy skip-the-line cultural access, artisan pastries, and scenic evening cruises along the Seine.",
    highlights: [
      "Skip-the-line Eiffel Tower summit & Louvre Museum entry",
      "Evening dinner cruise along the River Seine",
      "Guided walking tour of Montmartre & Sacré-Cœur",
      "Half-day royal excursion to the Palace of Versailles",
    ],
    itinerary: [
      {
        day: 1,
        title: "Bonjour Paris & Champs-Élysées",
        description:
          "Hotel check-in near the Left Bank, Arc de Triomphe visit, and bistro welcome dinner.",
      },
      {
        day: 2,
        title: "Louvre Masterpieces & Tuileries",
        description:
          "Morning guided Louvre tour, afternoon stroll through Jardin des Tuileries and Sainte-Chapelle.",
      },
      {
        day: 3,
        title: "Eiffel Tower & Seine Dinner Cruise",
        description:
          "Ascend the Eiffel Tower at twilight followed by a gourmet cruise past illuminated bridges.",
      },
      {
        day: 4,
        title: "Palace of Versailles & Montmartre",
        description:
          "Tour the Hall of Mirrors and royal gardens, then end the evening in artistic Montmartre.",
      },
      {
        day: 5,
        title: "Café Morning & Departure",
        description:
          "Fresh croissants in Saint-Germain-des-Prés and private airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-paris-1",
        author: "Claire Martin",
        initials: "CM",
        date: "3 weeks ago",
        rating: 5,
        comment:
          "Seamless hotel location and zero waiting at the Louvre. The Seine cruise was magical.",
      },
      {
        id: "r-paris-2",
        author: "Murad Aliyev",
        initials: "MA",
        date: "1 month ago",
        rating: 4.5,
        comment:
          "Great balance between guided landmarks and free time to explore Parisian cafés.",
      },
    ],
  },
  {
    id: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    price: 1099,
    rating: 4.9,
    reviewCount: 1835,
    durationDays: 8,
    hotelStars: 4,
    flightIncluded: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Crimson torii gates, tranquil Zen gardens, bamboo groves, and tea traditions.",
    description:
      "Step into Japan's cultural soul in Kyoto. Wander lantern-lit alleys in Gion, walk beneath thousands of vermilion gates at Fushimi Inari, experience an authentic matcha tea ceremony, and take a bullet train day trip to historic Nara.",
    highlights: [
      "Private traditional matcha tea ceremony in Gion",
      "Early-morning walk through Arashiyama Bamboo Grove",
      "Fushimi Inari Shrine & Kinkaku-ji Golden Pavilion",
      "Day trip to Nara Deer Park & Todai-ji Temple",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Historic Gion Walk",
        description:
          "Check into a central Kyoto hotel and explore Yasaka Shrine and traditional wooden machiya streets.",
      },
      {
        day: 2,
        title: "Fushimi Inari & Kiyomizu-dera",
        description:
          "Climb the famous torii trail at sunrise and visit Kyoto's iconic hilltop wooden temple.",
      },
      {
        day: 3,
        title: "Arashiyama Bamboo Grove & River",
        description:
          "Stroll the soaring bamboo forest, Tenryu-ji Zen garden, and scenic Togetsukyo Bridge.",
      },
      {
        day: 4,
        title: "Golden Pavilion & Tea Ceremony",
        description:
          "Admire Kinkaku-ji and participate in a kimono-hosted tea ceremony.",
      },
      {
        day: 5,
        title: "Nara Cultural Day Trip",
        description:
          "Meet Nara's sacred bowing deer and see the Great Buddha at Todai-ji.",
      },
      {
        day: 6,
        title: "Nishiki Market & Kaiseki Dinner",
        description:
          "Taste local street specialties in Kyoto's kitchen and enjoy a multi-course kaiseki feast.",
      },
      {
        day: 7,
        title: "Philosopher's Path & Free Exploration",
        description:
          "Canal-side temple walk, craft shopping, and optional onsen hot spring visit.",
      },
      {
        day: 8,
        title: "Departure Transfer",
        description: "Smooth bullet train or airport express transfer home.",
      },
    ],
    reviews: [
      {
        id: "r-kyoto-1",
        author: "Kenji Sato",
        initials: "KS",
        date: "1 week ago",
        rating: 5,
        comment:
          "Every temple and garden felt peaceful because the itinerary avoided peak crowds.",
      },
    ],
  },
  {
    id: "santorini-greece",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    price: 1299,
    rating: 4.8,
    reviewCount: 2710,
    durationDays: 6,
    hotelStars: 5,
    flightIncluded: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Whitewashed caldera cliffs, blue domes, volcanic beaches, and Aegean sunsets.",
    description:
      "Perched high above the shimmering Aegean Sea, Santorini delivers postcard perfection at every turn. Stay in a caldera-view boutique suite, sail past volcanic hot springs on a catamaran, and savor Mediterranean wines overlooking Oia's legendary sunset.",
    highlights: [
      "Caldera-view suite accommodation with daily breakfast",
      "Sunset catamaran cruise with Greek BBQ & snorkeling",
      "Guided hike from Fira to Oia along the cliff trail",
      "Volcanic vineyard tasting & Akrotiri archaeological site",
    ],
    itinerary: [
      {
        day: 1,
        title: "Island Arrival & Oia Sunset",
        description:
          "Private transfer to your cliffside hotel and welcome dinner overlooking the caldera.",
      },
      {
        day: 2,
        title: "Fira to Oia Scenic Caldera Trail",
        description:
          "Guided coastal walk past blue-domed chapels with panoramic photography stops.",
      },
      {
        day: 3,
        title: "Luxury Catamaran Sailing Day",
        description:
          "Sail to Red Beach, White Beach, and volcanic hot springs with fresh seafood onboard.",
      },
      {
        day: 4,
        title: "Ancient Akrotiri & Wine Tasting",
        description:
          "Explore the Minoan Bronze Age city and sample crisp Assyrtiko wines.",
      },
      {
        day: 5,
        title: "Perissa Black Sand Beach & Leisure",
        description:
          "Unwind by the sea, browse local galleries, and enjoy your farewell Aegean dinner.",
      },
      {
        day: 6,
        title: "Morning Espresso & Departure",
        description: "Relaxed terrace breakfast and airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-santorini-1",
        author: "Elena Petrova",
        initials: "EP",
        date: "2 weeks ago",
        rating: 5,
        comment:
          "The catamaran sunset cruise was the highlight of our year. Worth every penny!",
      },
    ],
  },
  {
    id: "dubai-uae",
    name: "Dubai",
    country: "UAE",
    region: "Middle East",
    price: 1399,
    rating: 4.7,
    reviewCount: 2190,
    durationDays: 5,
    hotelStars: 5,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Futuristic skyscrapers, golden desert safaris, luxury marinas, and souks.",
    description:
      "Where ultra-modern architecture meets Arabian desert heritage. Stand atop the world's tallest tower, ride across red dunes into a starlit Bedouin camp, cruise past Dubai Marina's illuminated skyline, and explore the vibrant spice and gold souks.",
    highlights: [
      "Burj Khalifa At The Top (124th & 125th floors) tickets",
      "4x4 golden desert safari with BBQ dinner & stargazing",
      "Evening luxury yacht cruise around Palm Jumeirah",
      "Historic Al Fahidi district & traditional abra ride",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Downtown Dubai Fountains",
        description:
          "5-star hotel check-in, Dubai Mall stroll, and fountain show dinner.",
      },
      {
        day: 2,
        title: "Burj Khalifa & Museum of the Future",
        description:
          "Panoramic skyline views in the morning and architectural showcase in the afternoon.",
      },
      {
        day: 3,
        title: "Arabian Desert Safari Adventure",
        description:
          "Dune bashing, sandboarding, camel ride, and live desert camp feast.",
      },
      {
        day: 4,
        title: "Old Dubai Souks & Marina Yacht",
        description:
          "Explore Creek heritage sites by day and sail around Palm Jumeirah at sunset.",
      },
      {
        day: 5,
        title: "Beach Club Morning & Departure",
        description: "Relax at JBR beach before private transfer to DXB.",
      },
    ],
    reviews: [
      {
        id: "r-dubai-1",
        author: "Rashad Hasanov",
        initials: "RH",
        date: "3 weeks ago",
        rating: 4.7,
        comment:
          "Super smooth booking! The desert safari and Marina yacht cruise were top notch.",
      },
    ],
  },
  {
    id: "rome-italy",
    name: "Rome",
    country: "Italy",
    region: "Europe",
    price: 1199,
    rating: 4.8,
    reviewCount: 3040,
    durationDays: 6,
    hotelStars: 4,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Ancient amphitheaters, Renaissance masterpieces, lively piazzas, and gelato.",
    description:
      "Walk through 2,500 years of living history in the Eternal City. Tour the Colosseum arena floor, marvel at the Sistine Chapel, toss a coin into the Trevi Fountain, and learn to roll handmade pasta with a Roman chef in Trastevere.",
    highlights: [
      "Priority Colosseum, Roman Forum & Palatine Hill tour",
      "Vatican Museums, Sistine Chapel & St. Peter's Basilica",
      "Authentic Roman pasta & tiramisu cooking class",
      "Evening food tour in charming Trastevere",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Piazza Navona",
        description:
          "Check in near the historic center and stroll to the Pantheon and Trevi Fountain.",
      },
      {
        day: 2,
        title: "Ancient Rome & Colosseum",
        description:
          "Guided tour of the Colosseum arena, Roman Forum, and Capitoline viewpoints.",
      },
      {
        day: 3,
        title: "Vatican City Treasures",
        description:
          "Early access to Vatican Museums, Raphael Rooms, and St. Peter's dome.",
      },
      {
        day: 4,
        title: "Trastevere Cooking & Market Walk",
        description:
          "Shop Campo de' Fiori ingredients and cook fresh carbonara & tiramisu.",
      },
      {
        day: 5,
        title: "Borghese Gallery & Villa Gardens",
        description:
          "Bernini sculptures, scenic park views, and farewell Italian feast.",
      },
      {
        day: 6,
        title: "Espresso & Departure",
        description: "Morning leisure and airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-rome-1",
        author: "Marco Rossi",
        initials: "MR",
        date: "2 weeks ago",
        rating: 4.9,
        comment:
          "The Trastevere food walk alone made the entire trip worth it. Incredible guides.",
      },
    ],
  },
  {
    id: "swiss-alps-switzerland",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    price: 1499,
    rating: 4.9,
    reviewCount: 1620,
    durationDays: 7,
    hotelStars: 4,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Snow-capped peaks, turquoise alpine lakes, scenic trains, and chalet villages.",
    description:
      "Breathe pure mountain air across Interlaken, Lauterbrunnen, and Zermatt. Ride panoramic Swiss trains past glacier valleys, ascend to Jungfraujoch — the Top of Europe — and unwind in cozy timber chalets with fondue views.",
    highlights: [
      "Swiss Travel Pass & scenic panoramic rail journeys",
      "Jungfraujoch Top of Europe cogwheel rail excursion",
      "Lake Brienz turquoise boat cruise & waterfall valley",
      "Matterhorn Gornergrat railway viewpoint in Zermatt",
    ],
    itinerary: [
      {
        day: 1,
        title: "Zurich Arrival to Lucerne",
        description:
          "Scenic rail transfer to Lucerne, Chapel Bridge walk, and lakeside dinner.",
      },
      {
        day: 2,
        title: "GoldenPass Express to Interlaken",
        description:
          "Panoramic mountain train ride and evening stroll between Lakes Thun and Brienz.",
      },
      {
        day: 3,
        title: "Lauterbrunnen & Jungfraujoch",
        description:
          "Visit the valley of 72 waterfalls and ascend to Europe's highest railway station.",
      },
      {
        day: 4,
        title: "Grindelwald First Cliff Walk",
        description:
          "Cable car adventure, alpine lake Bachalpsee hike, and mountain cheese tasting.",
      },
      {
        day: 5,
        title: "Car-Free Zermatt & Matterhorn",
        description:
          "Arrive in Zermatt and ride the Gornergrat railway for iconic Matterhorn panoramas.",
      },
      {
        day: 6,
        title: "Alpine Spa & Swiss Fondue Night",
        description:
          "Relaxing wellness morning and traditional chalet fondue celebration.",
      },
      {
        day: 7,
        title: "Scenic Return & Departure",
        description: "Comfortable rail connection back to Zurich Airport.",
      },
    ],
    reviews: [
      {
        id: "r-swiss-1",
        author: "Hannah Weber",
        initials: "HW",
        date: "1 month ago",
        rating: 5,
        comment:
          "Like stepping inside a snow globe. Every train connection ran to the exact minute!",
      },
    ],
  },
  {
    id: "cappadocia-turkey",
    name: "Cappadocia",
    country: "Turkey",
    region: "Middle East",
    price: 799,
    rating: 4.8,
    reviewCount: 1945,
    durationDays: 4,
    hotelStars: 4,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Sunrise hot air balloons, fairy chimneys, cave boutique hotels, and canyons.",
    description:
      "Float over surreal volcanic valleys as hundreds of hot air balloons color the Anatolian sky at dawn. Sleep inside a luxury carved-stone cave suite, explore ancient underground cities, and savor clay-pot kebabs in Göreme.",
    highlights: [
      "Boutique stone cave hotel stay with terrace breakfast",
      "Sunrise hot air balloon flight over Love & Rose Valleys",
      "Göreme Open-Air Museum & Kaymakli Underground City",
      "Sunset ATV valley ride & pottery workshop in Avanos",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Göreme & Sunset Point",
        description:
          "Check into your carved cave hotel and watch golden hour over Red Valley.",
      },
      {
        day: 2,
        title: "Hot Air Balloon Flight & North Tour",
        description:
          "Dawn balloon ride followed by Uchisar Castle, Pasabag fairy chimneys, and Avanos.",
      },
      {
        day: 3,
        title: "Underground City & Ihlara Canyon",
        description:
          "Descend into centuries-old subterranean tunnels and hike along the river valley.",
      },
      {
        day: 4,
        title: "Terrace Coffee & Departure",
        description:
          "Watch the balloons one last time from your terrace before airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-cap-1",
        author: "Aysel Mammadova",
        initials: "AM",
        date: "5 days ago",
        rating: 5,
        comment:
          "Waking up in a cave hotel with balloons floating right above us was pure magic!",
      },
    ],
  },
  {
    id: "barcelona-spain",
    name: "Barcelona",
    country: "Spain",
    region: "Europe",
    price: 999,
    rating: 4.6,
    reviewCount: 1780,
    durationDays: 5,
    hotelStars: 4,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Gaudí's whimsical architecture, sunny Mediterranean beaches, and tapas nights.",
    description:
      "Vibrant, sun-drenched, and endlessly creative — Barcelona fuses modernist wonders with golden sands. Marvel inside Sagrada Família, meander the medieval Gothic Quarter, feast on fresh tapas at La Boqueria, and watch sunset from Park Güell.",
    highlights: [
      "Fast-track Sagrada Família & Park Güell guided visit",
      "Gothic Quarter & El Born architectural walking tour",
      "Authentic Catalan tapas & paella tasting evening",
      "Barceloneta beachfront bike ride & Montjuïc cable car",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & La Rambla Stroll",
        description:
          "Hotel check-in near Eixample, La Boqueria market snacks, and tapas dinner.",
      },
      {
        day: 2,
        title: "Gaudí's Masterpieces",
        description:
          "Explore Sagrada Família, Casa Batlló, and mosaic terraces at Park Güell.",
      },
      {
        day: 3,
        title: "Gothic Quarter & Barceloneta",
        description:
          "Morning medieval history tour and relaxed afternoon by the Mediterranean shore.",
      },
      {
        day: 4,
        title: "Montjuïc Views & Flamenco Night",
        description:
          "Hilltop panoramic cable car, botanical gardens, and passionate live flamenco show.",
      },
      {
        day: 5,
        title: "Churros & Departure",
        description: "Morning shopping on Passeig de Gràcia and airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-bcn-1",
        author: "Lucas Fernandez",
        initials: "LF",
        date: "3 weeks ago",
        rating: 4.6,
        comment:
          "Great mix of art, beach time, and amazing food. Park Güell at sunset was stunning.",
      },
    ],
  },
  {
    id: "maldives-maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Asia",
    price: 1899,
    rating: 4.9,
    reviewCount: 1490,
    durationDays: 6,
    hotelStars: 5,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Overwater turquoise villas, coral lagoons, manta rays, and barefoot luxury.",
    description:
      "Escape to a private coral atoll surrounded by crystalline lagoons. Step directly from your overwater villa deck into warm tropical waters teeming with colorful marine life, dine under the stars on a sandbank, and recharge in total serenity.",
    highlights: [
      "5-star overwater lagoon villa with half-board dining",
      "Roundtrip scenic speedboat/seaplane island transfer",
      "Guided coral reef snorkeling & sunset dolphin cruise",
      "Private candlelit beach dinner on the shoreline",
    ],
    itinerary: [
      {
        day: 1,
        title: "Malé Arrival & Lagoon Villa Check-in",
        description:
          "Scenic transfer across turquoise atolls to your private overwater bungalow.",
      },
      {
        day: 2,
        title: "House Reef Snorkeling & Paddleboarding",
        description:
          "Swim alongside sea turtles and tropical fish right from your villa steps.",
      },
      {
        day: 3,
        title: "Sandbank Picnic & Dolphin Cruise",
        description:
          "Spend the day on a secluded white sandbar and spot spinner dolphins at sunset.",
      },
      {
        day: 4,
        title: "Overwater Spa & Starlight Dinner",
        description:
          "Rejuvenating island massage followed by a private oceanfront tasting menu.",
      },
      {
        day: 5,
        title: "Island Leisure & Kayaking",
        description:
          "Glass-bottom kayaking, infinity pool lounging, and sunset cocktails.",
      },
      {
        day: 6,
        title: "Final Swim & Departure",
        description: "Morning lagoon dip and transfer back to Velana Airport.",
      },
    ],
    reviews: [
      {
        id: "r-mal-1",
        author: "Nadia Karim",
        initials: "NK",
        date: "2 weeks ago",
        rating: 5,
        comment:
          "Heaven on earth. The turquoise water looked even better in person than in photos.",
      },
    ],
  },
  {
    id: "reykjavik-iceland",
    name: "Reykjavik",
    country: "Iceland",
    region: "Europe",
    price: 1599,
    rating: 4.8,
    reviewCount: 1320,
    durationDays: 7,
    hotelStars: 4,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Glaciers, roaring waterfalls, geothermal lagoons, and northern lights skies.",
    description:
      "Journey through the land of fire and ice. Soak in mineral-rich geothermal lagoons, stand behind thundering waterfalls along the South Coast, walk across black volcanic sands, and hunt for the dancing Aurora Borealis.",
    highlights: [
      "Golden Circle: Thingvellir, Geysir & Gullfoss waterfall",
      "Geothermal Blue Lagoon comfort entrance included",
      "South Coast glacier lagoon & Reynisfjara black sand beach",
      "Guided Northern Lights evening chase outside the city",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Geothermal Lagoon Soak",
        description:
          "Relax in steaming blue mineral waters before checking into downtown Reykjavik.",
      },
      {
        day: 2,
        title: "Golden Circle Wonders",
        description:
          "Witness erupting geysers, tectonic valleys, and Gullfoss canyon falls.",
      },
      {
        day: 3,
        title: "South Coast Waterfalls & Black Sands",
        description:
          "Visit Seljalandsfoss, Skógafoss, and dramatic basalt cliffs at Vík.",
      },
      {
        day: 4,
        title: "Jökulsárlón Glacier Lagoon & Diamond Beach",
        description:
          "Watch glittering icebergs drift to sea along sparkling volcanic shores.",
      },
      {
        day: 5,
        title: "Glacier Hike & Aurora Chase",
        description:
          "Guided crampon walk on Solheimajökull and evening Northern Lights hunt.",
      },
      {
        day: 6,
        title: "Reykjavik Design & Whale Watching",
        description:
          "Explore Hallgrímskirkja, cozy bakeries, and harbor boat excursion.",
      },
      {
        day: 7,
        title: "Farewell Iceland",
        description: "Airport express transfer to Keflavik International.",
      },
    ],
    reviews: [
      {
        id: "r-ice-1",
        author: "Liam O'Connor",
        initials: "LO",
        date: "1 month ago",
        rating: 4.9,
        comment:
          "Every single mile looked like another planet. Seeing the northern lights was surreal.",
      },
    ],
  },
  {
    id: "baku-azerbaijan",
    name: "Baku",
    country: "Azerbaijan",
    region: "Caucasus",
    price: 699,
    rating: 4.9,
    reviewCount: 1540,
    durationDays: 4,
    hotelStars: 5,
    flightIncluded: true,
    image:
      "https://images.unsplash.com/photo-1596306499398-8d88944a5ec4?auto=format&fit=crop&w=1000&q=80",
    shortDescription:
      "Caspian seaside boulevard, UNESCO Old City walls, Flame Towers, and cuisine.",
    description:
      "Discover the Land of Fire where Silk Road history meets bold futuristic design. Wander cobbled alleys inside UNESCO-listed Icherisheher, admire Zaha Hadid's Heydar Aliyev Center, stroll the Caspian Boulevard, and explore ancient petroglyphs in Gobustan.",
    highlights: [
      "Guided walking tour of Icherisheher & Maiden Tower",
      "Heydar Aliyev Center & Highland Park Flame Towers views",
      "Gobustan Rock Art Museum & bubbling mud volcanoes",
      "Authentic Azerbaijani plov, qutab & samovar tea tasting",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Caspian Boulevard Evening",
        description:
          "Check into your central hotel and enjoy sunset views from Highland Park.",
      },
      {
        day: 2,
        title: "Icherisheher & Heydar Aliyev Center",
        description:
          "Discover Shirvanshahs' Palace, Carpet Museum, and Baku's iconic curving landmark.",
      },
      {
        day: 3,
        title: "Gobustan, Ateshgah & Yanardag",
        description:
          "Explore ancient carvings, mud volcanoes, the Fire Temple, and Burning Mountain.",
      },
      {
        day: 4,
        title: "Nizami Street & Departure",
        description:
          "Last-minute saffron & silk souvenir shopping before airport transfer.",
      },
    ],
    reviews: [
      {
        id: "r-baku-1",
        author: "Sophie Laurent",
        initials: "SL",
        date: "1 week ago",
        rating: 5,
        comment:
          "Baku completely surprised us — warm hospitality, gorgeous architecture, and amazing food!",
      },
    ],
  },
];

export const FEATURED_TOURS: FeaturedTour[] = [
  {
    id: "mediterranean-escape",
    title: "Mediterranean Escape",
    days: 7,
    countries: 3,
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=80",
    destinationId: "santorini-greece",
    tag: "Best Seller",
  },
  {
    id: "asian-adventure",
    title: "Asian Adventure",
    days: 10,
    countries: 4,
    price: 1799,
    image:
      "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1000&q=80",
    destinationId: "kyoto-japan",
    tag: "Culture & Nature",
  },
  {
    id: "alps-explorer",
    title: "Alps Explorer",
    days: 6,
    countries: 2,
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
    destinationId: "swiss-alps-switzerland",
    tag: "Scenic Rail",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Emily Carter",
    role: "Traveled to Bali",
    initials: "EC",
    rating: 5,
    comment:
      "An amazing experience! Everything from flights to boutique hotels was perfectly organized.",
  },
  {
    id: "t-2",
    name: "James Miller",
    role: "Traveled to Santorini",
    initials: "JM",
    rating: 4.9,
    comment:
      "Beautiful destinations and genuinely caring support from the TravelGo team throughout our trip.",
  },
  {
    id: "t-3",
    name: "Sophia Lee",
    role: "Traveled to Kyoto",
    initials: "SL",
    rating: 5,
    comment:
      "TravelGo made my dream trip to Japan so effortless, smooth, and deeply memorable!",
  },
];

export function getDestinationById(id: string): Destination | undefined {
  return DESTINATIONS.find((destination) => destination.id === id);
}

export function getAllCountries(): string[] {
  return Array.from(new Set(DESTINATIONS.map((d) => d.country))).sort();
}
