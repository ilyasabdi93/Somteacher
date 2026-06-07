import { Product } from './types';

export const initialProducts: Product[] = [
  {
    id: "prod-apple-iphone15",
    name: "Apple iPhone 15 Pro Max",
    nameSo: "Apple iPhone 15 Pro Max",
    description: "Experience the power of titanium with the advanced A17 Pro chip, custom Action button, and the ultimate 5x Telephoto camera on iPhone.",
    descriptionSo: "La qabso awoodda titanium-ka oo wata mashiinka awoodda badan ee A17 Pro, batoonka gaarka ah ee Action-ka, iyo kamaradda ugu dambaysa ee 5x Telephoto ee iPhone.",
    price: 1199,
    category: "Apple",
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=60",
    features: [
      "Titanium design with textured matte glass back",
      "A17 Pro chip with 6-core GPU for console-level gaming",
      "Pro camera system (48MP Main, Ultra Wide, and Telephoto)",
      "USB-C connector supporting USB 3 speeds up to 10Gb/s"
    ],
    featuresSo: [
      "Nashqad Titanium ah oo leh galaas dambe oo matte ah",
      "Kombiyuutarka A17 Pro oo leh GPU 6-core ah oo loogu talagalay ciyaaraha heerka sare ah",
      "Nidaam kamaradeed Pro ah (48MP Main, Ultra Wide, iyo Telephoto)",
      "Xiriiriyaha USB-C ee taageeraya xawaaraha USB 3 ilaa 10Gb/s"
    ],
    stock: 25,
    specs: {
      "Display": "6.7-inch Super Retina XDR OLED, 120Hz",
      "Processor": "Apple A17 Pro (3nm)",
      "Storage": "256GB / 512GB / 1TB",
      "Battery": "4441 mAh with 25W charging"
    },
    specsSo: {
      "Shaashada": "6.7-inch Super Retina XDR OLED, 120Hz",
      "Mashiinka": "Apple A17 Pro (3nm)",
      "Kaydka": "256GB / 512GB / 1TB",
      "Batariga": "4441 mAh oo leh dallad caadi ah oo 25W ah"
    }
  },
  {
    id: "prod-samsung-s24",
    name: "Samsung Galaxy S24 Ultra",
    nameSo: "Samsung Galaxy S24 Ultra",
    description: "Unleash whole new levels of creativity, productivity and possibility starting with the most important device in your life: your smartphone.",
    descriptionSo: "Kala soo bax heerar cusub oo hal-abuurnimo, wax-soosaar iyo fursado adigoo ka bilaabaya aaladda ugu muhiimsan noloshaada: taleefankaaga gacanta.",
    price: 1299,
    category: "Samsung",
    rating: 4.8,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=60",
    features: [
      "Built-in S Pen allows you to write, sketch, and navigate",
      "Galaxy AI capabilities: Circle to Search, Live Translate, Note Assist",
      "Quad Telephoto System with 50MP optical zoom camera",
      "Titanium frame and Corning Gorilla Armor glass screen"
    ],
    featuresSo: [
      "Qalinka S Pen oo ku dhex jira kaas oo kuu oggolaanaya inaad wax qorto, sawirto, oo aad dhex marto shaashada",
      "Awoodaha Galaxy AI: Goobaabi si aad u Baarto, Turjumaad Toos ah, Caawiyaha Qoraalka",
      "Nidaamka Quad Telephoto oo leh kamarad zoom indhaha ah oo 50MP ah",
      "Qaab Titanium ah iyo shaashad galaas Corning Gorilla Armor ah"
    ],
    stock: 18,
    specs: {
      "Display": "6.8-inch Dynamic AMOLED 2X, 120Hz, HDR10+",
      "Processor": "Snapdragon 8 Gen 3 for Galaxy",
      "Storage": "256GB / 512GB / 1TB",
      "Battery": "5000 mAh with 45W fast charging"
    },
    specsSo: {
      "Shaashada": "6.8-inch Dynamic AMOLED 2X, 120Hz, HDR10+",
      "Mashiinka": "Snapdragon 8 Gen 3 ee loogu talagalay Galaxy",
      "Kaydka": "256GB / 512GB / 1TB",
      "Batariga": "5000 mAh oo leh dallad degdeg ah oo 45W ah"
    }
  },
  {
    id: "prod-tecno-camon30",
    name: "Tecno Camon 30 Premier",
    nameSo: "Tecno Camon 30 Premier",
    description: "The ultimate photography powerhouse featuring dual Sony chipsets and stunning professional-grade zoom lens capabilities.",
    descriptionSo: "Mashiinka sawir-qaadista ee ugu dambeeyay oo wata laba chipsets oo Sony ah iyo awoodaha muraayadaha zoom ee heerka sare ah ee xirfadleyda.",
    price: 449,
    category: "Tecno",
    rating: 4.7,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60",
    features: [
      "Dual Sony Imaging chips with 50MP Ultra-Duo camera setup",
      "120Hz LTPO AMOLED curved high-fidelity screen",
      "70W Ultra Charge fully powers up in less than 45 minutes",
      "Futuristic classic-camera design language"
    ],
    featuresSo: [
      "Laba xabo oo sawir qaadis Sony ah oo wata kamarad 50MP Ultra-Duo ah",
      "120Hz LTPO AMOLED shaashad qaloocan oo leh midabyo sax ah",
      "70W Ultra Charge oo si buuxda u dallacaysa in ka yar 45 daqiiqo",
      "Luuqad nashqad futuristic ah oo u eg kamaraddii hore ee qadiimiga ah"
    ],
    stock: 30,
    specs: {
      "Display": "6.77-inch LTPO AMOLED, 1.5K, 120Hz, 1400 nits",
      "Processor": "MediaTek Dimensity 8200 Ultimate",
      "Storage": "512GB Storage + 12GB RAM",
      "Battery": "5000 mAh with 70W wired charging"
    },
    specsSo: {
      "Shaashada": "6.77-inch LTPO AMOLED, 1.5K, 120Hz, 1400 nits",
      "Mashiinka": "MediaTek Dimensity 8200 Ultimate",
      "Kaydka": "512GB Kayd ah + 12GB RAM",
      "Batariga": "5000 mAh oo leh dallad fiilo leh oo 70W ah"
    }
  },
  {
    id: "prod-infinix-note40",
    name: "Infinix Note 40 Pro",
    nameSo: "Infinix Note 40 Pro",
    description: "Experience revolutionary magnetic safe charging and hyper-fast seamless performance tailored for daily excellence.",
    descriptionSo: "La kulan dallacaadda badbaadada leh ee magnetic-ga ah iyo waxqabadka aadka u degdegga ah oo loogu talagalay tayada maalin kasta.",
    price: 299,
    category: "Infinix",
    rating: 4.6,
    reviewsCount: 51,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60",
    features: [
      "All-round FastCharge 2.0 with MagCharge technology",
      "3D Curved 120Hz AMOLED Display with Corning Gorilla Glass",
      "108MP OIS Super-Zoom Camera for ultra-clear portraits",
      "Active Halo Design: Chat & Music breathing lighting"
    ],
    featuresSo: [
      "All-round FastCharge 2.0 oo wata tignoolajiyada MagCharge",
      "3D Curved 120Hz AMOLED Shaashad qaloocan oo leh muraayad Gorilla Glass ah",
      "108MP OIS Super-Zoom Kamaradd oo loogu talagalay sawirada aadka u cad",
      "Nashqada Active Halo: Iftiinka midabbada leh ee sheekada & muusikada"
    ],
    stock: 40,
    specs: {
      "Display": "6.78-inch 3D Curved AMOLED, 120Hz, FHD+",
      "Processor": "MediaTek Helio G99 Ultimate",
      "Storage": "256GB Storage + 12GB RAM",
      "Battery": "5000 mAh with 70W Multi-speed FastCharge"
    },
    specsSo: {
      "Shaashada": "6.78-inch 3D Curved AMOLED, 120Hz, FHD+",
      "Mashiinka": "MediaTek Helio G99 Ultimate",
      "Kaydka": "256GB Kayd ah + 12GB RAM",
      "Batariga": "5000 mAh oo leh dallad barayaal badan oo 70W ah"
    }
  },
  {
    id: "prod-apple-ipadpro",
    name: "iPad Pro 13-inch (M4)",
    nameSo: "iPad Pro 13-inch (M4)",
    description: "The thinnest Apple product ever, featuring the breakthrough Ultra Retina XDR display and the outrageously fast M4 chip.",
    descriptionSo: "Alaabtii Apple ugu dhuubneyd abid, oo wadata shaashadda Ultra Retina XDR ee cajiibka ah iyo chip-ka M4 ee aadka u dheereeya.",
    price: 1299,
    category: "iPad",
    rating: 4.9,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=60",
    features: [
      "Breakthrough Tandem OLED Ultra Retina XDR display",
      "Next-generation Apple M4 chip with hardware-accelerated ray tracing",
      "Landscape 12MP Ultra Wide camera with Center Stage support",
      "Compatible with advanced Apple Pencil Pro and Magic Keyboard"
    ],
    featuresSo: [
      "Shaashadda Tandem OLED Ultra Retina XDR ee cajiibka ah",
      "Mashiinka Apple M4 ee jiilka xiga oo wata raad-raac raajo oo qalabaysan",
      "Kamarad 12MP Ultra Wide ah oo loogu talagalay wicitaanada fiidiyowga ee Center Stage",
      "La jaanqaadi kara Apple Pencil Pro ee horumarsan iyo Magic Keyboard"
    ],
    stock: 12,
    specs: {
      "Display": "13-inch Ultra Retina XDR Tandem OLED, 120Hz, ProMotion",
      "Processor": "Apple M4 (9-core CPU / 10-core GPU)",
      "Storage": "256GB / 512GB / 1TB / 2TB",
      "Battery": "38.99-watt-hour rechargeable lithium-polymer"
    },
    specsSo: {
      "Shaashada": "13-inch Ultra Retina XDR Tandem OLED, 120Hz, ProMotion",
      "Mashiinka": "Apple M4 (9-core CPU / 10-core GPU)",
      "Kaydka": "256GB / 512GB / 1TB / 2TB",
      "Batariga": "Batariga lithium-polymer oo loogu talagalay isticmaalka dheer"
    }
  },
  {
    id: "prod-apple-macbook",
    name: "Apple MacBook Pro 14-inch (M3)",
    nameSo: "Apple MacBook Pro 14-inch (M3)",
    description: "The ultimate pro laptop leaps forward with the M3 chip. Outstanding battery life and beautiful Liquid Retina XDR screen.",
    descriptionSo: "Laptop-ka ugu dambeeya ee pro oo horay u boodaya isagoo wata chip-ka M3. Cimri batari oo aad u wanaagsan iyo shaashad qurux badan oo Liquid Retina XDR ah.",
    price: 1599,
    category: "Laptops",
    rating: 4.9,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
    features: [
      "Apple M3 chip with 8-core CPU and 10-core GPU",
      "Up to 22 hours of battery life for continuous professional workflows",
      "Brilliant Liquid Retina XDR display with 1600 nits peak brightness",
      "Six-speaker sound system with force-cancelling woofers"
    ],
    featuresSo: [
      "Mashiinka Apple M3 oo leh 8-core CPU iyo 10-core GPU",
      "Ilaa 22 saacadood oo nolosha batari ah oo loogu talagalay shaqooyinka adag",
      "Shaashadda quruxda badan ee Liquid Retina XDR oo leh 1600 nits oo dhalaal sare ah",
      "Nidaamka sanqadha ee lix-speaker ah oo wata bass aad u xoog badan"
    ],
    stock: 10,
    specs: {
      "Display": "14.2-inch Liquid Retina XDR, ProMotion 120Hz",
      "Processor": "Apple M3 (8-core CPU, 10-core GPU)",
      "Storage": "512GB / 1TB SSD, 8GB / 16GB Unified Memory",
      "Battery": "Up to 22 hours Apple TV app movie playback"
    },
    specsSo: {
      "Shaashada": "14.2-inch Liquid Retina XDR, ProMotion 120Hz",
      "Mashiinka": "Apple M3 (8-core CPU, 10-core GPU)",
      "Kaydka": "512GB / 1TB SSD, 8GB / 16GB Unified Memory",
      "Batariga": "Ilaa 22 saacadood oo daawasho fiidiyow ama shaqo dheeri ah"
    }
  },
  {
    id: "prod-hp-spectre",
    name: "HP Spectre x360 2-in-1 Laptop",
    nameSo: "HP Spectre x360 Laptop",
    description: "Immerse yourself in premium craftsmanship, stunning 2.8K OLED touch display, and high-performance Intel Core Ultra AI processor.",
    descriptionSo: "Is dhex geli farsamada gacanta ee qaaliga ah, daawashada cajiibka ah ee 2.8K OLED ee taabashada, iyo mashiinka waxqabadka sare ee Intel Core Ultra AI.",
    price: 1399,
    category: "Laptops",
    rating: 4.8,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1496181130204-755241544e35?w=600&auto=format&fit=crop&q=60",
    features: [
      "Versatile 360-degree hinge lets you use as laptop or tablet",
      "Intel Core Ultra 7 processor with dedicated NPU for AI acceleration",
      "Stunning 14-inch 2.8K OLED touchscreen with Pen support",
      "Immersive dual Poly Studio audio tuning with quad speakers"
    ],
    featuresSo: [
      "Balaadhinta 360-degree ee dhinac kasta kuu oggolaanaya inaad u isticmaasho sidii laptop ama tablet",
      "Processor-ka Intel Core Ultra 7 oo leh NPU u gaar ah deg-degga AI-ga",
      "Shaashadda quruxda badan ee 14-inch 2.8K OLED oo wadata taageerada Qalinka",
      "Nidaam maqal oo hodan ah oo Poly Studio ah oo leh afar ku-hadla"
    ],
    stock: 15,
    specs: {
      "Display": "14-inch 2.8K (2880 x 1800) OLED Touchscreen, 120Hz",
      "Processor": "Intel Core Ultra 7 155H (up to 4.8 GHz)",
      "Storage": "1TB PCIe NVMe M.2 SSD + 16GB LPDDR5x RAM",
      "Battery": "Up to 13 hours mixed usage, 68 Wh battery"
    },
    specsSo: {
      "Shaashada": "14-inch 2.8K (2880 x 1800) OLED Touchscreen, 120Hz",
      "Mashiinka": "Intel Core Ultra 7 155H (ilaa 4.8 GHz)",
      "Kaydka": "1TB PCIe NVMe M.2 SSD + 16GB LPDDR5x RAM",
      "Batariga": "Ilaa 13 saacadood oo adeegsi isku dhaf ah, 68 Wh batari"
    }
  }
];
