// AUTO-GENERATED oleh tools/gen_demo.py — sama dengan supabase/seed.sql.
// Data ini HANYA dipakai saat Supabase belum dikonfigurasi (mode pratinjau).
// Semua item berlabel DEMO dan bukan properti nyata.
import type { Category, Property } from '@/types';

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

export const DEMO_CATEGORIES: Category[] = [
  {
    "id": "00000000-0000-4000-9000-000000000001",
    "slug": "house",
    "name": "House",
    "description": "Rumah tapak untuk keluarga, dari rumah minimalis hingga hunian premium.",
    "image_url": "https://images.unsplash.com/photo-1591474200742-8e512e6f98f8",
    "display_order": 1
  },
  {
    "id": "00000000-0000-4000-9000-000000000002",
    "slug": "apartment",
    "name": "Apartment",
    "description": "Unit apartemen praktis di pusat kota.",
    "image_url": "https://images.unsplash.com/photo-1624204386084-dd8c05e32226",
    "display_order": 2
  },
  {
    "id": "00000000-0000-4000-9000-000000000003",
    "slug": "villa",
    "name": "Villa",
    "description": "Villa untuk hunian maupun investasi sewa.",
    "image_url": "https://images.unsplash.com/photo-1581974206939-b42731ea9dc9",
    "display_order": 3
  },
  {
    "id": "00000000-0000-4000-9000-000000000004",
    "slug": "land",
    "name": "Land",
    "description": "Kavling tanah siap bangun.",
    "image_url": "https://images.unsplash.com/photo-1494187570835-b188e7f0f26e",
    "display_order": 4
  },
  {
    "id": "00000000-0000-4000-9000-000000000005",
    "slug": "commercial",
    "name": "Commercial Property",
    "description": "Ruko, kantor, dan ruang usaha.",
    "image_url": "https://images.unsplash.com/photo-1621831337128-35676ca30868",
    "display_order": 5
  }
];

export const DEMO_PROPERTIES: Property[] = [
  {
    "id": "00000000-0000-4000-8000-000000000001",
    "title": "Oscanada Residence (DEMO)",
    "slug": "oscanada-residence-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Oscanada Residence adalah contoh listing house di area Jakarta Selatan untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "house",
    "price": 3250000000,
    "price_period": "sale",
    "location": "Jakarta Selatan",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 180,
    "building_area": 220,
    "bedrooms": 4,
    "bathrooms": 3,
    "floors": 2,
    "facilities": [
      "Carport 2 mobil",
      "Taman belakang",
      "Dapur bersih & kotor",
      "Keamanan 24 jam"
    ],
    "status": "available",
    "featured": true,
    "is_published": true,
    "is_demo": true,
    "rating": 4.8,
    "created_at": daysAgo(2),
    "updated_at": daysAgo(2),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000001000000",
        "property_id": "00000000-0000-4000-8000-000000000001",
        "image_url": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Oscanada Residence (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000001000001",
        "property_id": "00000000-0000-4000-8000-000000000001",
        "image_url": "https://images.unsplash.com/photo-1600121848594-d8644e57abab",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Oscanada Residence (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000002",
    "title": "Pullman Loft (DEMO)",
    "slug": "pullman-loft-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Pullman Loft adalah contoh listing apartment di area Jakarta Pusat untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "apartment",
    "price": 12500000,
    "price_period": "month",
    "location": "Jakarta Pusat",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": null,
    "building_area": 56,
    "bedrooms": 1,
    "bathrooms": 1,
    "floors": 1,
    "facilities": [
      "Kolam renang",
      "Gym",
      "Akses kartu",
      "Furnished"
    ],
    "status": "available",
    "featured": false,
    "is_published": true,
    "is_demo": true,
    "rating": 4.5,
    "created_at": daysAgo(4),
    "updated_at": daysAgo(4),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000002000000",
        "property_id": "00000000-0000-4000-8000-000000000002",
        "image_url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Pullman Loft (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000002000001",
        "property_id": "00000000-0000-4000-8000-000000000002",
        "image_url": "https://images.unsplash.com/photo-1617228069096-4638a7ffc906",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Pullman Loft (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000003",
    "title": "Holiday Villa Canggu (DEMO)",
    "slug": "holiday-villa-canggu-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Holiday Villa Canggu adalah contoh listing villa di area Badung, Bali untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "villa",
    "price": 45000000,
    "price_period": "month",
    "location": "Badung, Bali",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 300,
    "building_area": 210,
    "bedrooms": 3,
    "bathrooms": 3,
    "floors": 2,
    "facilities": [
      "Private pool",
      "Taman tropis",
      "Furnished",
      "Dekat pantai"
    ],
    "status": "available",
    "featured": true,
    "is_published": true,
    "is_demo": true,
    "rating": 5,
    "created_at": daysAgo(1),
    "updated_at": daysAgo(1),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000003000000",
        "property_id": "00000000-0000-4000-8000-000000000003",
        "image_url": "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Holiday Villa Canggu (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000003000001",
        "property_id": "00000000-0000-4000-8000-000000000003",
        "image_url": "https://images.unsplash.com/photo-1590476490365-e1a8e952fee4",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Holiday Villa Canggu (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000004",
    "title": "Venice Townhouse (DEMO)",
    "slug": "venice-townhouse-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Venice Townhouse adalah contoh listing house di area Tangerang Selatan untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "house",
    "price": 1850000000,
    "price_period": "sale",
    "location": "Tangerang Selatan",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 120,
    "building_area": 150,
    "bedrooms": 3,
    "bathrooms": 2,
    "floors": 2,
    "facilities": [
      "One gate system",
      "Taman",
      "Carport"
    ],
    "status": "available",
    "featured": true,
    "is_published": true,
    "is_demo": true,
    "rating": 4.6,
    "created_at": daysAgo(6),
    "updated_at": daysAgo(6),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000004000000",
        "property_id": "00000000-0000-4000-8000-000000000004",
        "image_url": "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Venice Townhouse (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000004000001",
        "property_id": "00000000-0000-4000-8000-000000000004",
        "image_url": "https://images.unsplash.com/photo-1556911220-bff31c812dba",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Venice Townhouse (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000005",
    "title": "Grizzly Cottage (DEMO)",
    "slug": "grizzly-cottage-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Grizzly Cottage adalah contoh listing house di area Bandung untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "house",
    "price": 2100000000,
    "price_period": "sale",
    "location": "Bandung",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 250,
    "building_area": 190,
    "bedrooms": 4,
    "bathrooms": 3,
    "floors": 2,
    "facilities": [
      "Teras luas",
      "Udara sejuk",
      "Carport",
      "Halaman depan"
    ],
    "status": "sold",
    "featured": true,
    "is_published": true,
    "is_demo": true,
    "rating": 4.7,
    "created_at": daysAgo(9),
    "updated_at": daysAgo(9),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000005000000",
        "property_id": "00000000-0000-4000-8000-000000000005",
        "image_url": "https://images.unsplash.com/photo-1518107784960-eb57c673a7ba",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Grizzly Cottage (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000005000001",
        "property_id": "00000000-0000-4000-8000-000000000005",
        "image_url": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Grizzly Cottage (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000006",
    "title": "Kavling Hijau Sentul (DEMO)",
    "slug": "kavling-hijau-sentul-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Kavling Hijau Sentul adalah contoh listing land di area Bogor untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "land",
    "price": 950000000,
    "price_period": "sale",
    "location": "Bogor",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 400,
    "building_area": null,
    "bedrooms": null,
    "bathrooms": null,
    "floors": null,
    "facilities": [
      "SHM (perlu verifikasi)",
      "Akses jalan 6 m",
      "Lingkungan hijau"
    ],
    "status": "available",
    "featured": false,
    "is_published": true,
    "is_demo": true,
    "rating": null,
    "created_at": daysAgo(12),
    "updated_at": daysAgo(12),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000006000000",
        "property_id": "00000000-0000-4000-8000-000000000006",
        "image_url": "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Kavling Hijau Sentul (DEMO)",
        "display_order": 0
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000007",
    "title": "Ruko Niaga Darmo (DEMO)",
    "slug": "ruko-niaga-darmo-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Ruko Niaga Darmo adalah contoh listing commercial property di area Surabaya untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "commercial",
    "price": 180000000,
    "price_period": "year",
    "location": "Surabaya",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 90,
    "building_area": 240,
    "bedrooms": null,
    "bathrooms": 2,
    "floors": 3,
    "facilities": [
      "Area parkir",
      "Pinggir jalan utama",
      "Listrik 11.000 VA"
    ],
    "status": "rented",
    "featured": false,
    "is_published": true,
    "is_demo": true,
    "rating": 4.2,
    "created_at": daysAgo(15),
    "updated_at": daysAgo(15),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000007000000",
        "property_id": "00000000-0000-4000-8000-000000000007",
        "image_url": "https://images.unsplash.com/photo-1634316010579-465525ebab20",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Ruko Niaga Darmo (DEMO)",
        "display_order": 0
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000008",
    "title": "Skyline Suites (DEMO)",
    "slug": "skyline-suites-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Skyline Suites adalah contoh listing apartment di area Surabaya untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "apartment",
    "price": 1250000000,
    "price_period": "sale",
    "location": "Surabaya",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": null,
    "building_area": 72,
    "bedrooms": 2,
    "bathrooms": 1,
    "floors": 1,
    "facilities": [
      "City view",
      "Kolam renang",
      "Lobby 24 jam"
    ],
    "status": "available",
    "featured": false,
    "is_published": true,
    "is_demo": true,
    "rating": 4.4,
    "created_at": daysAgo(18),
    "updated_at": daysAgo(18),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000008000000",
        "property_id": "00000000-0000-4000-8000-000000000008",
        "image_url": "https://images.unsplash.com/photo-1580216643062-cf460548a66a",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Skyline Suites (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000008000001",
        "property_id": "00000000-0000-4000-8000-000000000008",
        "image_url": "https://images.unsplash.com/photo-1600121848594-d8644e57abab",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Skyline Suites (DEMO)",
        "display_order": 1
      }
    ]
  },
  {
    "id": "00000000-0000-4000-8000-000000000009",
    "title": "Rumah Kayu Batu (DEMO)",
    "slug": "rumah-kayu-batu-demo",
    "description": "[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Rumah Kayu Batu adalah contoh listing house di area Batu, Jawa Timur untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.",
    "property_type": "house",
    "price": 1400000000,
    "price_period": "sale",
    "location": "Batu, Jawa Timur",
    "address": "Alamat demo — bukan properti nyata",
    "land_area": 200,
    "building_area": 140,
    "bedrooms": 3,
    "bathrooms": 2,
    "floors": 2,
    "facilities": [
      "Pemandangan gunung",
      "Balkon",
      "Taman"
    ],
    "status": "available",
    "featured": false,
    "is_published": true,
    "is_demo": true,
    "rating": 4.9,
    "created_at": daysAgo(21),
    "updated_at": daysAgo(21),
    "property_images": [
      {
        "id": "00000000-0000-4000-a000-000009000000",
        "property_id": "00000000-0000-4000-8000-000000000009",
        "image_url": "https://images.unsplash.com/photo-1756706718604-ef4af3970e33",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Rumah Kayu Batu (DEMO)",
        "display_order": 0
      },
      {
        "id": "00000000-0000-4000-a000-000009000001",
        "property_id": "00000000-0000-4000-8000-000000000009",
        "image_url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
        "alt_text": "Foto ilustrasi Unsplash, bukan foto Rumah Kayu Batu (DEMO)",
        "display_order": 1
      }
    ]
  }
];
