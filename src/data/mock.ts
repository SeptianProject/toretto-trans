import type {
  Tour,
  Destination,
  CompanyStats,
  Testimonial,
  Vehicle,
} from "@/types";

// ─── Tours ───────────────────────────────────────────────────────────────────

export const mockTours: Tour[] = [
  {
    id: "1",
    slug: "pulau-madura-2d1n",
    title: "Pulau Madura Adventure",
    category: "Pulau",
    description:
      "Paket wisata Pulau Madura 2 hari 1 malam dari Surabaya melintasi Jembatan Suramadu. Nikmati wisata sejarah Keraton Sumenep, pesona Pantai Lombang, hingga kuliner autentik khas Madura dengan armada nyaman.",
    price: 450000,
    duration: "2 Hari 1 Malam",
    minParticipants: 5,
    maxParticipants: 20,
    image: "/images/tours/pulau madura.webp",
    rating: 4.8,
    reviewCount: 32,
    highlights: [
      "Jembatan Suramadu",
      "Pantai Lombang",
      "Kuliner Sate Madura",
      "Keraton Sumenep",
    ],
    meetingPoint: "Surabaya (Bandara Juanda / Stasiun / Titik Jemput Grup)",
    includes: [
      "Transportasi AC PP Surabaya – Madura",
      "Driver, BBM, tol & parkir",
      "Penginapan 1 malam (sekamar berdua/bertiga)",
      "Tiket masuk destinasi sesuai itinerary",
      "Air mineral selama perjalanan",
    ],
    excludes: [
      "Pengeluaran pribadi & oleh-oleh",
      "Makan di luar jadwal paket",
      "Tipping driver/guide (sukarela)",
    ],
    itinerary: [
      {
        day: "Hari 1",
        title: "Surabaya – Suramadu – Wisata Kuliner & Sumenep",
        activities: [
          "Penjemputan peserta di area Surabaya & lintas Jembatan Suramadu",
          "Wisata kuliner khas Madura (Sate Madura / Bebek lokal)",
          "Check-in penginapan di area Madura & istirahat",
          "Kunjungan ke Keraton Sumenep & wisata malam kota",
        ],
      },
      {
        day: "Hari 2",
        title: "Pantai Lombang – Belanja Oleh-Oleh – Surabaya",
        activities: [
          "Sarapan dan check-out penginapan",
          "Eksplorasi dan bersantai di Pantai Lombang",
          "Singgah di pusat oleh-oleh khas Madura",
          "Perjalanan kembali menuju Surabaya & selesai",
        ],
      },
    ],
    isPopular: true,
  },
  {
    id: "2",
    slug: "pantai-papuma-1d",
    title: "Pantai Papuma & Watu Ulo",
    category: "Pantai",
    description:
      "Trip 1 hari dari Surabaya menuju Pantai Papuma dan Watu Ulo Jember. Cocok untuk rombongan yang ingin menikmati pasir putih, formasi batu karang ikonik, aktivitas pantai, dan sunset dalam satu hari.",
    price: 320000,
    duration: "1 Hari",
    minParticipants: 8,
    maxParticipants: 30,
    image: "/images/tours/pantai papuma.webp",
    rating: 4.9,
    reviewCount: 47,
    highlights: ["Pantai Papuma", "Watu Ulo", "Snorkeling", "Sunset View"],
    meetingPoint: "Surabaya & Sidoarjo",
    includes: [
      "Transportasi AC PP Surabaya – Jember",
      "Driver, BBM, tol & parkir",
      "Tiket masuk Pantai Papuma & Watu Ulo",
      "Air mineral selama perjalanan",
    ],
    excludes: [
      "Sewa perahu/alat snorkeling (opsional)",
      "Makan & pengeluaran pribadi",
      "Tipping driver (sukarela)",
    ],
    itinerary: [
      {
        day: "Hari 1",
        title: "Surabaya – Papuma – Watu Ulo – Kembali ke Surabaya",
        activities: [
          "Penjemputan dini hari di titik kumpul Surabaya",
          "Eksplorasi Pantai Papuma, spot karang & aktivitas pantai",
          "Kunjungan ke Pantai Watu Ulo dan berburu foto sunset",
          "Perjalanan pulang menuju Surabaya",
        ],
      },
    ],
    isPopular: true,
  },
  {
    id: "3",
    slug: "bromo-sunrise-2d1n",
    title: "Bromo Sunrise Magical",
    category: "Alam",
    description:
      "Paket tour Bromo 2 hari 1 malam berangkat dari Surabaya. Saksikan sunrise terbaik di Penanjakan, jelajahi Kawah Bromo, Pasir Berbisik, hingga Bukit Teletubbies dengan Jeep 4x4 dan jadwal yang terencana.",
    price: 680000,
    duration: "2 Hari 1 Malam",
    minParticipants: 6,
    maxParticipants: 25,
    image: "/images/tours/sunrise bromo.webp",
    rating: 5.0,
    reviewCount: 61,
    highlights: [
      "Sunrise Penanjakan",
      "Kawah Bromo",
      "Pasir Berbisik",
      "Bukit Teletubbies",
    ],
    meetingPoint: "Surabaya (Bandara Juanda / Stasiun / Hotel)",
    includes: [
      "Transportasi AC PP Surabaya – Bromo",
      "Jeep 4x4 Bromo (4 spot utama)",
      "Tiket masuk TNBTS wisatawan domestik",
      "Penginapan/homestay 1 malam",
      "Driver, BBM, tol & parkir",
    ],
    excludes: [
      "Sewa kuda & jaket di area Bromo",
      "Konsumsi di luar paket",
      "Selisih tiket WNA (jika ada)",
    ],
    itinerary: [
      {
        day: "Hari 1",
        title: "Surabaya – Area Wisata Bromo",
        activities: [
          "Penjemputan peserta di Surabaya & perjalanan ke kawasan Bromo",
          "Check-in homestay/penginapan & acara bebas",
        ],
      },
      {
        day: "Hari 2",
        title: "Sunrise Bromo 4 Spot – Kembali ke Surabaya",
        activities: [
          "Penjemputan Jeep pukul 03.00 WIB menuju Penanjakan",
          "Kawah Bromo, Pasir Berbisik, dan Bukit Teletubbies",
          "Kembali ke penginapan untuk sarapan & check-out",
          "Perjalanan kembali menuju Surabaya",
        ],
      },
    ],
    isPopular: true,
  },
  {
    id: "4",
    slug: "team-gathering-surabaya",
    title: "Team Gathering Package",
    category: "Gathering",
    description:
      "Paket corporate gathering & outing perusahaan dari Surabaya dengan konsep fleksibel. Termasuk pilihan armada bus pariwisata/Hiace, agenda team building, catering, dan dokumentasi acara.",
    price: 250000,
    duration: "Fleksibel",
    minParticipants: 20,
    maxParticipants: 100,
    image: "/images/tours/gathering.webp",
    rating: 4.7,
    reviewCount: 28,
    highlights: [
      "Outbound Activities",
      "Team Building",
      "Catering",
      "Dokumentasi",
    ],
    meetingPoint: "Kantor / Titik Kumpul Area Surabaya Raya",
    includes: [
      "Armada transportasi sesuai jumlah peserta",
      "Program outbound & fasilitator team building",
      "Konsumsi/catering sesuai paket",
      "Dokumentasi acara",
    ],
    excludes: [
      "Biaya penginapan tambahan (jika menginap)",
      "Sewa sound system & kebutuhan khusus panggung",
      "Pengeluaran pribadi peserta",
    ],
    itinerary: [
      {
        day: "Custom",
        title: "Susunan Acara Menyesuaikan Kebutuhan Perusahaan",
        activities: [
          "Konsultasi destinasi (Batu, Trawas, Bromo, Bali, atau luar kota)",
          "Sesi ice breaking, fun games & team building",
          "Makan bersama, hiburan, dan dokumentasi",
        ],
      },
    ],
    isPopular: false,
  },
  {
    id: "5",
    slug: "pulau-bawean-3d2n",
    title: "Pulau Bawean Explorer",
    category: "Pulau",
    description:
      "Paket wisata Pulau Bawean 3 hari 2 malam untuk menjelajahi Danau Kastoba, Penangkaran Rusa Bawean, Pantai Mayangkara, dan spot snorkeling air jernih dengan penginapan serta panduan lengkap.",
    price: 950000,
    duration: "3 Hari 2 Malam",
    minParticipants: 8,
    maxParticipants: 20,
    image: "/images/tours/pulau bawean.webp",
    rating: 4.9,
    reviewCount: 19,
    highlights: [
      "Danau Kastoba",
      "Penangkaran Rusa",
      "Snorkeling",
      "Pantai Mayangkara",
    ],
    meetingPoint: "Surabaya / Pelabuhan Gresik",
    includes: [
      "Transportasi lokal selama di Pulau Bawean",
      "Penginapan 2 malam",
      "Tiket wisata & panduan lokal",
      "Perlengkapan snorkeling standar",
    ],
    excludes: [
      "Tiket kapal ekspres PP (opsional dibantu pemesanan)",
      "Makan di luar program",
      "Pengeluaran pribadi",
    ],
    itinerary: [
      {
        day: "Hari 1",
        title: "Kedatangan Bawean – Penangkaran Rusa",
        activities: [
          "Tiba di Pulau Bawean & check-in penginapan",
          "Kunjungan ke Penangkaran Rusa & menikmati senja pesisir",
        ],
      },
      {
        day: "Hari 2",
        title: "Danau Kastoba – Snorkeling & Pantai Mayangkara",
        activities: [
          "Trekking ringan menuju Danau Kastoba",
          "Aktivitas snorkeling & santai di Pantai Mayangkara",
        ],
      },
      {
        day: "Hari 3",
        title: "Wisata Kuliner & Kepulangan",
        activities: [
          "Belanja oleh-oleh khas Bawean",
          "Menuju pelabuhan untuk perjalanan pulang",
        ],
      },
    ],
    isPopular: false,
  },
  {
    id: "6",
    slug: "pantai-plengkung-g-land",
    title: "G-Land Surfing Paradise",
    category: "Pantai",
    description:
      "Paket petualangan Pantai Plengkung (G-Land) Banyuwangi 2 hari 1 malam dari Surabaya. Nikmati ombak surfing kelas dunia, suasana hutan tropis Taman Nasional Alas Purwo, hingga pengalaman camping di tepi pantai.",
    price: 780000,
    duration: "2 Hari 1 Malam",
    minParticipants: 5,
    maxParticipants: 15,
    image: "/images/tours/g land surfing.webp",
    rating: 4.8,
    reviewCount: 22,
    highlights: [
      "Surfing World Class",
      "Hutan Tropis",
      "Camping",
      "Snorkeling",
    ],
    meetingPoint: "Surabaya (Titik Jemput Grup)",
    includes: [
      "Transportasi AC PP Surabaya – Banyuwangi",
      "Akses kawasan Alas Purwo & G-Land",
      "Perlengkapan camping / akomodasi sesuai pilihan paket",
      "Driver, BBM & parkir",
    ],
    excludes: [
      "Sewa papan surfing & instruktur",
      "Konsumsi & pengeluaran pribadi",
      "Tipping driver/guide (sukarela)",
    ],
    itinerary: [
      {
        day: "Hari 1",
        title: "Surabaya – Alas Purwo – Pantai Plengkung (G-Land)",
        activities: [
          "Perjalanan dari Surabaya menuju Taman Nasional Alas Purwo",
          "Eksplorasi pantai, sesi surfing/snorkeling & persiapan camping",
        ],
      },
      {
        day: "Hari 2",
        title: "Morning Session – Kembali ke Surabaya",
        activities: [
          "Menikmati suasana pagi hutan tropis & pesisir G-Land",
          "Check-out & perjalanan kembali menuju Surabaya",
        ],
      },
    ],
    isPopular: false,
  },
];

// ─── Destinations ─────────────────────────────────────────────────────────────

export const mockDestinations: Destination[] = [
  {
    id: "1",
    name: "Bromo Tengger",
    province: "Jawa Timur",
    image: "/images/destinations/bromo.webp",
    tourCount: 4,
    description:
      "Keajaiban vulkanik Jawa Timur dengan sunrise paling ikonik di Indonesia.",
  },
  {
    id: "2",
    name: "Banyuwangi",
    province: "Jawa Timur",
    image: "/images/destinations/banyuwangi.webp",
    tourCount: 6,
    description:
      "The Sunrise of Java — surga tersembunyi dengan Kawah Ijen, G-Land, dan Baluran.",
  },
  {
    id: "3",
    name: "Pulau Madura",
    province: "Jawa Timur",
    image: "/images/destinations/madura.webp",
    tourCount: 3,
    description:
      "Budaya kerapan sapi, kuliner sate legendaris, dan pantai-pantai eksotis.",
  },
  {
    id: "4",
    name: "Malang Raya",
    province: "Jawa Timur",
    image: "/images/destinations/malang.webp",
    tourCount: 5,
    description:
      "Kota wisata dengan Coban Rondo, Selecta, dan sejuknya udara pegunungan.",
  },
];

// ─── Stats ───────────────────────────────────────────────────────────────────

export const mockStats: CompanyStats = {
  yearsOfExperience: 5,
  totalTourPackages: 24,
  totalCustomers: 85,
  totalFleet: 12,
};

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const mockTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rizky Pratama",
    avatar: "/images/avatars/rizky.webp",
    rating: 5,
    comment:
      "Pelayanan PT New Toretto Trans sangat profesional! Trip ke Bromo kemarin sangat berkesan. Guide-nya ramah, akomodasi oke, dan harga sangat terjangkau. Pasti balik lagi!",
    tourName: "Bromo Sunrise Magical",
    date: "2026-04-15",
  },
  {
    id: "2",
    name: "Sari Dewi",
    avatar: "/images/avatars/sari.webp",
    rating: 5,
    comment:
      "Pertama kali pakai jasa tour, dan PT New Toretto Trans tidak mengecewakan. Itinerary-nya simple dan tidak ribet. Sangat recommended untuk keluarga!",
    tourName: "Pantai Papuma & Watu Ulo",
    date: "2026-03-22",
  },
  {
    id: "3",
    name: "Deni Kurniawan",
    avatar: "/images/avatars/deni.webp",
    rating: 5,
    comment:
      "Kami pakai untuk gathering kantor 50 orang. Semua terorganisir dengan baik. Tim Toretto sangat responsif dan fleksibel sesuai kebutuhan kami.",
    tourName: "Team Gathering Package",
    date: "2026-02-10",
  },
  {
    id: "4",
    name: "Mega Putri",
    avatar: "/images/avatars/mega.webp",
    rating: 5,
    comment:
      "Trip ke Pulau Bawean selama 3 hari benar-benar menakjubkan. Spot yang dikunjungi keren semua, guide lokal yang berpengalaman. Worth every penny!",
    tourName: "Pulau Bawean Explorer",
    date: "2026-01-30",
  },
];

// ─── Vehicles ─────────────────────────────────────────────────────────────────

export const mockVehicles: Vehicle[] = [
  {
    id: "1",
    slug: "toyota-alphard",
    type: "mobil",
    name: "Toyota Alphard",
    capacity: 7,
    pricePerDay: 2500000,
    image: "/images/vehicles/toyota-alpard.webp",
    features: ["Mobil", "Driver", "BBM", "Minum", "Buah"],
    available: true,
  },
  {
    id: "2",
    slug: "toyota-avanza",
    type: "mobil",
    name: "Toyota Avanza",
    capacity: 7,
    pricePerDay: 900000,
    image: "/images/vehicles/toyota-avanza.webp",
    features: ["Mobil", "Driver", "BBM"],
    available: true,
  },
  {
    id: "3",
    slug: "toyota-innova-reborn",
    type: "mobil",
    name: "Toyota Innova Reborn",
    capacity: 8,
    pricePerDay: 1000000,
    image: "/images/vehicles/toyota-innova-reborn.webp",
    features: ["Mobil", "Driver", "BBM"],
    available: true,
  },
  {
    id: "4",
    slug: "toyota-innova-zenix-q",
    type: "mobil",
    name: "Zenix Q",
    capacity: 7,
    pricePerDay: 1400000,
    image: "/images/vehicles/zenix-q.webp",
    features: ["Mobil", "Driver", "BBM"],
    available: true,
  },
  {
    id: "5",
    slug: "toyota-hiace-premio",
    type: "mobil",
    name: "Premio",
    capacity: 14,
    pricePerDay: 1400000,
    image: "/images/vehicles/premio.webp",
    features: ["Mobil", "Driver", "BBM", "Minum"],
    available: true,
  },
  {
    id: "6",
    slug: "toyota-innova-zenix-g",
    type: "mobil",
    name: "Zenix G",
    capacity: 7,
    pricePerDay: 1200000,
    image: "/images/vehicles/zenix-g.webp",
    features: ["Mobil", "Driver", "BBM"],
    available: true,
  },
  {
    id: "7",
    slug: "toyota-hiace-commuter",
    type: "mobil",
    name: "Commuter",
    capacity: 16,
    pricePerDay: 1200000,
    image: "/images/vehicles/commuter.webp",
    features: ["Mobil", "Driver", "BBM", "Minum"],
    available: true,
  },
  {
    id: "8",
    slug: "medium-bus-pariwisata",
    type: "bus",
    name: "Bus Medium (35 seat)",
    capacity: 35,
    pricePerDay: 1700000,
    image: "/images/vehicles/bus-m.webp",
    features: [
      // "AC",
      // "Full Tank",
      // "Driver",
      // "Asuransi",
      // "Reclining Seat",
      // "Audio",
    ],
    available: true,
  },
  {
    id: "9",
    slug: "big-bus-pariwisata",
    type: "bus",
    name: "Bus Besar (50 seat)",
    capacity: 50,
    pricePerDay: 2000000,
    image: "/images/vehicles/bus-b.webp",
    features: [
      // "AC",
      // "Full Tank",
      // "Driver",
      // "Asuransi",
      // "Reclining Seat",
      // "TV",
      // "Toilet",
    ],
    available: true,
  },
];
