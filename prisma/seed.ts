import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Simple password hashing without bcryptjs for demo
const hashPassword = async (password: string): Promise<string> => {
  // In production, use bcryptjs. For demo, using simple encoding
  return Buffer.from(password).toString('base64');
};

const realProducts = [
  // MOBILES
  {
    name: "Apple iPhone 15 Pro Max 256GB Natural Titanium",
    description: "6.7\" Super Retina XDR display with ProMotion • A17 Pro chip with 6-core CPU, 6-core GPU • Pro camera system: 48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto • Up to 29 hours video playback • USB-C with USB 3 • IP68 water resistance",
    price: 159900,
    originalPrice: 169900,
    discount: 6,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 12450,
    inStock: true,
    variants: [
      { name: "Color", values: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"] },
      { name: "Storage", values: ["128GB", "256GB", "512GB", "1TB"] }
    ],
    specs: {
      "Display": "6.7\" Super Retina XDR with ProMotion",
      "Chip": "A17 Pro",
      "Storage": "256GB",
      "Camera": "48MP + 12MP + 12MP (5x Telephoto)",
      "Battery": "Up to 29 hours video",
      "OS": "iOS 17",
      "Weight": "221g",
      "Water Resistance": "IP68"
    }
  },
  {
    name: "Samsung Galaxy S24 Ultra 512GB Titanium Gray",
    description: "6.8\" Dynamic AMOLED 2X 120Hz • Snapdragon 8 Gen 3 for Galaxy • 200MP + 50MP + 12MP + 10MP Quad Camera • 100x Space Zoom • S Pen included • 5000mAh with 45W charging",
    price: 129999,
    originalPrice: 139999,
    discount: 7,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Samsung",
    rating: 4.7,
    reviewCount: 8930,
    inStock: true,
    variants: [
      { name: "Color", values: ["Titanium Gray", "Titanium Violet", "Titanium Yellow", "Titanium Black"] },
      { name: "Storage", values: ["256GB", "512GB", "1TB"] }
    ],
    specs: {
      "Display": "6.8\" Dynamic AMOLED 2X 120Hz",
      "Processor": "Snapdragon 8 Gen 3 for Galaxy",
      "RAM": "12GB",
      "Storage": "512GB",
      "Camera": "200MP + 50MP + 12MP + 10MP",
      "Battery": "5000mAh, 45W Fast Charging",
      "S Pen": "Integrated",
      "OS": "Android 14 (One UI 6.1)"
    }
  },
  {
    name: "OnePlus 12 16GB/512GB Flowy Emerald",
    description: "6.82\" 2K LTPO ProXDR 120Hz • Snapdragon 8 Gen 3 • Hasselblad Camera: 50MP + 64MP + 48MP • 100W SUPERVOOC + 50W AIRVOOC • 5400mAh battery • Aqua Touch",
    price: 64999,
    originalPrice: 69999,
    discount: 7,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "OnePlus",
    rating: 4.6,
    reviewCount: 5670,
    inStock: true,
    variants: [
      { name: "Color", values: ["Flowy Emerald", "Silky Black"] },
      { name: "Storage", values: ["12GB/256GB", "16GB/512GB"] }
    ],
    specs: {
      "Display": "6.82\" 2K LTPO ProXDR 120Hz",
      "Processor": "Snapdragon 8 Gen 3",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB UFS 4.0",
      "Camera": "50MP + 64MP + 48MP (Hasselblad)",
      "Battery": "5400mAh, 100W SUPERVOOC",
      "OS": "OxygenOS 14 (Android 14)"
    }
  },
  {
    name: "Xiaomi 14 Ultra 16GB/512GB White",
    description: "6.73\" 2K AMOLED 120Hz • Leica Summilux 50MP + 50MP + 50MP + 50MP • Snapdragon 8 Gen 3 • 90W HyperCharge + 80W Wireless • 5300mAh • IP68",
    price: 99999,
    originalPrice: 109999,
    discount: 9,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Xiaomi",
    rating: 4.5,
    reviewCount: 3210,
    inStock: true,
    variants: [
      { name: "Color", values: ["White", "Black"] }
    ],
    specs: {
      "Display": "6.73\" 2K AMOLED 120Hz",
      "Processor": "Snapdragon 8 Gen 3",
      "Camera": "Leica Quad 50MP System",
      "Battery": "5300mAh, 90W Wired + 80W Wireless",
      "OS": "HyperOS (Android 14)"
    }
  },
  {
    name: "Google Pixel 8 Pro 128GB Obsidian",
    description: "6.7\" Super Actua Display 120Hz • Google Tensor G3 • 50MP + 48MP + 48MP Camera • 7 years OS updates • 5050mAh • 30W charging",
    price: 89999,
    originalPrice: 99999,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Google",
    rating: 4.6,
    reviewCount: 4520,
    inStock: true,
    variants: [
      { name: "Color", values: ["Obsidian", "Porcelain", "Bay"] },
      { name: "Storage", values: ["128GB", "256GB", "512GB", "1TB"] }
    ],
    specs: {
      "Display": "6.7\" Super Actua 120Hz",
      "Processor": "Google Tensor G3",
      "Camera": "50MP + 48MP + 48MP",
      "Battery": "5050mAh, 30W Fast Charging",
      "OS": "Android 14 (7 years updates)"
    }
  },
  {
    name: "Nothing Phone (2a) 128GB White",
    description: "6.7\" Flexible AMOLED 120Hz • MediaTek Dimensity 7200 Pro • 50MP + 50MP Camera • Glyph Interface • 5000mAh • 45W charging • Clean Android",
    price: 23999,
    originalPrice: 27999,
    discount: 14,
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Nothing",
    rating: 4.4,
    reviewCount: 3890,
    inStock: true,
    variants: [
      { name: "Color", values: ["White", "Black"] },
      { name: "Storage", values: ["128GB", "256GB"] }
    ],
    specs: {
      "Display": "6.7\" Flexible AMOLED 120Hz",
      "Processor": "MediaTek Dimensity 7200 Pro",
      "Camera": "50MP + 50MP",
      "Battery": "5000mAh, 45W",
      "OS": "Nothing OS 2.5 (Android 14)"
    }
  },
  {
    name: "Motorola Edge 50 Pro 256GB Luxe Lavender",
    description: "6.7\" 1.5K pOLED 144Hz • Snapdragon 7 Gen 3 • 50MP + 13MP + 10MP Camera • 4500mAh • 125W TurboPower • IP68",
    price: 31999,
    originalPrice: 35999,
    discount: 11,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Motorola",
    rating: 4.3,
    reviewCount: 2150,
    inStock: true,
    variants: [
      { name: "Color", values: ["Luxe Lavender", "Black Beauty", "Moonlight Pearl"] }
    ],
    specs: {
      "Display": "6.7\" 1.5K pOLED 144Hz",
      "Processor": "Snapdragon 7 Gen 3",
      "Camera": "50MP + 13MP + 10MP",
      "Battery": "4500mAh, 125W TurboPower",
      "OS": "Hello UI (Android 14)"
    }
  },
  {
    name: "Realme GT 6T 256GB Fluid Silver",
    description: "6.78\" 1.5K LTPO 120Hz • Snapdragon 7+ Gen 3 • 50MP + 8MP Camera • 5500mAh • 120W SUPERVOOC • GT Mode",
    price: 30999,
    originalPrice: 34999,
    discount: 11,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
    ],
    category: "mobiles",
    subCategory: "Smartphones",
    brand: "Realme",
    rating: 4.4,
    reviewCount: 3210,
    inStock: true,
    variants: [
      { name: "Color", values: ["Fluid Silver", "Razor Green"] }
    ],
    specs: {
      "Display": "6.78\" 1.5K LTPO 120Hz",
      "Processor": "Snapdragon 7+ Gen 3",
      "Camera": "50MP + 8MP",
      "Battery": "5500mAh, 120W SUPERVOOC",
      "OS": "realme UI 5.0 (Android 14)"
    }
  },

  // ELECTRONICS - LAPTOPS
  {
    name: "MacBook Air M3 13\" 16GB/512GB Midnight",
    description: "Apple M3 chip (8-core CPU, 10-core GPU) • 13.6\" Liquid Retina • 16GB Unified Memory • 512GB SSD • Up to 18hr battery • Fanless design • Two Thunderbolt 4 ports",
    price: 114900,
    originalPrice: 124900,
    discount: 8,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 4320,
    inStock: true,
    variants: [
      { name: "Chip", values: ["M3 8-core/10-core", "M3 8-core/8-core"] },
      { name: "Memory", values: ["8GB", "16GB", "24GB"] },
      { name: "Storage", values: ["256GB", "512GB", "1TB", "2TB"] },
      { name: "Color", values: ["Midnight", "Starlight", "Silver", "Space Gray"] }
    ],
    specs: {
      "Chip": "Apple M3 (8-core CPU, 10-core GPU)",
      "Memory": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "13.6\" Liquid Retina",
      "Battery": "Up to 18 hours",
      "Ports": "2x Thunderbolt 4, MagSafe 3, 3.5mm",
      "Weight": "1.24kg",
      "OS": "macOS Sonoma"
    }
  },
  {
    name: "MacBook Pro 14\" M3 Pro 18GB/512GB Space Black",
    description: "Apple M3 Pro (11-core CPU, 14-core GPU) • 14.2\" Liquid Retina XDR 120Hz • 18GB Unified • 512GB SSD • 22hr battery • ProMotion • Three Thunderbolt 4",
    price: 179900,
    originalPrice: 189900,
    discount: 5,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "Apple",
    rating: 4.9,
    reviewCount: 2890,
    inStock: true,
    variants: [
      { name: "Chip", values: ["M3 Pro", "M3 Max"] },
      { name: "Memory", values: ["18GB", "36GB", "48GB", "96GB", "128GB"] },
      { name: "Storage", values: ["512GB", "1TB", "2TB", "4TB", "8TB"] }
    ],
    specs: {
      "Chip": "Apple M3 Pro (11-core CPU, 14-core GPU)",
      "Memory": "18GB Unified",
      "Storage": "512GB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery": "Up to 22 hours",
      "Ports": "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3",
      "Weight": "1.55kg"
    }
  },
  {
    name: "Dell XPS 14 9440 Intel Core Ultra 7 32GB/1TB",
    description: "Intel Core Ultra 7 155H • 14.5\" 3.2K OLED Touch 120Hz • NVIDIA RTX 4050 6GB • 32GB LPDDR5x • 1TB PCIe SSD • Windows 11 Pro",
    price: 179990,
    originalPrice: 199990,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "Dell",
    rating: 4.5,
    reviewCount: 890,
    inStock: true,
    variants: [
      { name: "Processor", values: ["Intel Core Ultra 7", "Intel Core Ultra 5"] },
      { name: "Graphics", values: ["RTX 4050", "Integrated"] },
      { name: "Memory", values: ["16GB", "32GB", "64GB"] },
      { name: "Storage", values: ["512GB", "1TB", "2TB", "4TB"] }
    ],
    specs: {
      "Processor": "Intel Core Ultra 7 155H",
      "Graphics": "NVIDIA RTX 4050 6GB",
      "Memory": "32GB LPDDR5x",
      "Storage": "1TB PCIe SSD",
      "Display": "14.5\" 3.2K OLED Touch 120Hz",
      "OS": "Windows 11 Pro",
      "Battery": "69Whr",
      "Weight": "1.68kg"
    }
  },
  {
    name: "HP Spectre x360 14\" Intel Core Ultra 7 16GB/1TB",
    description: "Intel Core Ultra 7 155H • 14\" 2.8K OLED 120Hz • 16GB LPDDR5x • 1TB PCIe SSD • 2-in-1 Convertible • 9MP Camera • HP Rechargeable Pen",
    price: 149999,
    originalPrice: 169999,
    discount: 12,
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "HP",
    rating: 4.6,
    reviewCount: 1560,
    inStock: true,
    variants: [
      { name: "Color", values: ["Nightfall Black", "Slate Blue"] }
    ],
    specs: {
      "Processor": "Intel Core Ultra 7 155H",
      "Memory": "16GB LPDDR5x",
      "Storage": "1TB PCIe SSD",
      "Display": "14\" 2.8K OLED 120Hz Touch",
      "Form Factor": "2-in-1 Convertible",
      "Camera": "9MP with IR",
      "Weight": "1.44kg"
    }
  },
  {
    name: "ASUS ROG Zephyrus G14 RTX 4070 32GB/1TB",
    description: "AMD Ryzen 9 8945HS • 14\" 3K OLED 120Hz • NVIDIA RTX 4070 8GB • 32GB LPDDR5X • 1TB PCIe 4.0 • AniMe Matrix • 73Whr",
    price: 174990,
    originalPrice: 199990,
    discount: 13,
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "ASUS",
    rating: 4.7,
    reviewCount: 1230,
    inStock: true,
    variants: [
      { name: "GPU", values: ["RTX 4070", "RTX 4060", "RTX 4050"] }
    ],
    specs: {
      "Processor": "AMD Ryzen 9 8945HS",
      "Graphics": "NVIDIA RTX 4070 8GB",
      "Memory": "32GB LPDDR5X",
      "Storage": "1TB PCIe 4.0",
      "Display": "14\" 3K OLED 120Hz",
      "Battery": "73Whr",
      "Weight": "1.5kg"
    }
  },
  {
    name: "Lenovo ThinkPad X1 Carbon Gen 12 Intel Ultra 7 32GB/1TB",
    description: "Intel Core Ultra 7 155H • 14\" 2.8K OLED 120Hz • 32GB LPDDR5x • 1TB PCIe SSD • Intel Arc Graphics • MIL-STD-810H • 57Whr",
    price: 164990,
    originalPrice: 189990,
    discount: 13,
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Laptops",
    brand: "Lenovo",
    rating: 4.6,
    reviewCount: 980,
    inStock: true,
    variants: [
      { name: "Display", values: ["2.8K OLED", "WUXGA IPS", "2.8K OLED Touch"] }
    ],
    specs: {
      "Processor": "Intel Core Ultra 7 155H",
      "Graphics": "Intel Arc",
      "Memory": "32GB LPDDR5x",
      "Storage": "1TB PCIe SSD",
      "Display": "14\" 2.8K OLED 120Hz",
      "Weight": "0.98kg",
      "Durability": "MIL-STD-810H"
    }
  },

  // ELECTRONICS - AUDIO
  {
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    description: "Industry-leading noise cancellation with Auto NC Optimizer • 30-hour battery • 3 min charge = 3 hours • Multipoint connection • Speak-to-Chat • Wearing detection • LDAC",
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Audio",
    brand: "Sony",
    rating: 4.9,
    reviewCount: 15670,
    inStock: true,
    variants: [
      { name: "Color", values: ["Black", "Platinum Silver", "Midnight Blue"] }
    ],
    specs: {
      "Driver": "30mm",
      "Frequency Response": "4Hz-40kHz (JEITA)",
      "Battery": "30 hours (NC on), 40 hours (NC off)",
      "Charging": "USB-C, 3 min = 3 hours",
      "Bluetooth": "5.2",
      "Codecs": "LDAC, AAC, SBC",
      "Weight": "250g",
      "Noise Cancellation": "Auto NC Optimizer"
    }
  },
  {
    name: "Apple AirPods Pro (2nd Gen) USB-C",
    description: "H2 chip • 2x better Active Noise Cancellation • Adaptive Transparency • Personalized Spatial Audio • USB-C charging • 6hr listening (ANC on) • IP54",
    price: 24900,
    originalPrice: 26900,
    discount: 7,
    images: [
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Audio",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 23450,
    inStock: true,
    variants: [],
    specs: {
      "Chip": "Apple H2",
      "Noise Cancellation": "2x better",
      "Battery": "6 hours (ANC on), 30 hours (case)",
      "Charging": "USB-C, MagSafe, Qi",
      "Bluetooth": "5.3",
      "Audio": "Spatial Audio with Dynamic Head Tracking",
      "Water Resistance": "IP54"
    }
  },
  {
    name: "Bose QuietComfort Ultra Headphones",
    description: "World-class noise cancellation • Immersive Audio with Bose Immersive Audio • 24hr battery • CustomTune technology • Multipoint • Bluetooth 5.3",
    price: 34900,
    originalPrice: 39900,
    discount: 13,
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Audio",
    brand: "Bose",
    rating: 4.7,
    reviewCount: 8920,
    inStock: true,
    variants: [
      { name: "Color", values: ["Black", "White Smoke", "Sandstone"] }
    ],
    specs: {
      "Noise Cancellation": "World-class with CustomTune",
      "Battery": "24 hours (Immersive Audio on)",
      "Charging": "USB-C, 15 min = 2.5 hours",
      "Bluetooth": "5.3",
      "Codecs": "aptX Adaptive, AAC, SBC",
      "Weight": "254g"
    }
  },
  {
    name: "JBL Tour One M2 Wireless Headphones",
    description: "True Adaptive Noise Cancelling • JBL Spatial Sound • 50hr battery • 10 min = 5 hours • Personi-Fi 2.0 • Multipoint • Bluetooth 5.3 • Hi-Res Audio",
    price: 19999,
    originalPrice: 24999,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Audio",
    brand: "JBL",
    rating: 4.5,
    reviewCount: 4560,
    inStock: true,
    variants: [
      { name: "Color", values: ["Black", "Champagne"] }
    ],
    specs: {
      "Driver": "40mm",
      "Battery": "50 hours (ANC off), 30 hours (ANC on)",
      "Charging": "USB-C, 10 min = 5 hours",
      "Bluetooth": "5.3",
      "Codecs": "LDAC, aptX Adaptive, AAC",
      "Weight": "258g"
    }
  },
  {
    name: "boAt Nirvana Ion TWS Earbuds",
    description: "12.4mm drivers • ANC up to 35dB • 120hr total battery • Beast Mode 60ms latency • ENx Tech • Dual EQ • IPX5 • Bluetooth 5.3",
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "Audio",
    brand: "boAt",
    rating: 4.3,
    reviewCount: 45670,
    inStock: true,
    variants: [
      { name: "Color", values: ["Mystic Black", "Celestial Blue", "Aura Glow"] }
    ],
    specs: {
      "Driver": "12.4mm",
      "ANC": "Up to 35dB",
      "Battery": "120 hours total (case), 8 hours (buds)",
      "Latency": "60ms Beast Mode",
      "Bluetooth": "5.3",
      "Water Resistance": "IPX5"
    }
  },

  // ELECTRONICS - TVs
  {
    name: "LG 55\" 4K OLED Smart TV OLED55C3",
    description: "55\" 4K OLED • α9 AI Processor Gen6 • Dolby Vision IQ, Dolby Atmos • Gaming: 0.1ms, G-Sync, FreeSync, 120Hz • webOS 23 • ThinQ AI • 4x HDMI 2.1",
    price: 139990,
    originalPrice: 169990,
    discount: 18,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "TVs",
    brand: "LG",
    rating: 4.7,
    reviewCount: 3450,
    inStock: true,
    variants: [
      { name: "Size", values: ["42\"", "48\"", "55\"", "65\"", "77\"", "83\""] }
    ],
    specs: {
      "Display": "55\" 4K OLED (3840x2160)",
      "Processor": "α9 AI Processor Gen6",
      "Refresh Rate": "120Hz",
      "HDR": "Dolby Vision IQ, HDR10, HLG",
      "Audio": "40W, 2.2ch, Dolby Atmos",
      "Smart TV": "webOS 23",
      "Ports": "4x HDMI 2.1, 2x USB, Ethernet",
      "Gaming": "G-Sync, FreeSync, VRR, 0.1ms"
    }
  },
  {
    name: "Samsung 65\" 4K Neo QLED QA65QN85C",
    description: "65\" 4K Neo QLED • Quantum Matrix Technology • Neural Quantum Processor 4K • Quantum HDR 24x • Dolby Atmos, OTS+ • Gaming Hub 144Hz • Tizen OS",
    price: 119990,
    originalPrice: 189990,
    discount: 37,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "TVs",
    brand: "Samsung",
    rating: 4.7,
    reviewCount: 2340,
    inStock: true,
    variants: [
      { name: "Size", values: ["55\"", "65\"", "75\"", "85\""] }
    ],
    specs: {
      "Display": "65\" 4K Neo QLED",
      "Processor": "Neural Quantum Processor 4K",
      "Refresh Rate": "144Hz",
      "HDR": "Quantum HDR 24x",
      "Audio": "60W, 4.2.2ch, Dolby Atmos",
      "Smart TV": "Tizen OS",
      "Ports": "4x HDMI 2.1, 2x USB, Ethernet"
    }
  },
  {
    name: "Sony 55\" 4K XR OLED XR-55A80L",
    description: "55\" 4K OLED • Cognitive Processor XR • XR OLED Contrast Pro • Acoustic Surface Audio+ • Google TV • BRAVIA CORE • Perfect for PS5® • 2x HDMI 2.1",
    price: 179990,
    originalPrice: 219990,
    discount: 18,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80"
    ],
    category: "electronics",
    subCategory: "TVs",
    brand: "Sony",
    rating: 4.8,
    reviewCount: 1890,
    inStock: true,
    variants: [
      { name: "Size", values: ["42\"", "48\"", "55\"", "65\"", "77\""] }
    ],
    specs: {
      "Display": "55\" 4K OLED",
      "Processor": "Cognitive Processor XR",
      "Audio": "Acoustic Surface Audio+",
      "Smart TV": "Google TV",
      "Gaming": "4K 120Hz, VRR, Auto HDR Tone Mapping",
      "Ports": "4x HDMI (2x 2.1)"
    }
  },

  // APPLIANCES
  {
    name: "Samsung 7kg Fully Automatic Front Load Washing Machine",
    description: "Eco Bubble Technology • AI Control with SmartThings • Hygiene Steam • Digital Inverter Motor (20yr warranty) • 1200 RPM • 15 Wash Programs • 5 Star Energy Rating",
    price: 24990,
    originalPrice: 31990,
    discount: 22,
    images: [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "Washing Machines",
    brand: "Samsung",
    rating: 4.5,
    reviewCount: 5670,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["6.5kg", "7kg", "8kg", "9kg", "10kg", "12kg"] },
      { name: "Color", values: ["White", "Inox Silver"] }
    ],
    specs: {
      "Capacity": "7kg",
      "Type": "Fully Automatic Front Load",
      "Spin Speed": "1200 RPM",
      "Motor": "Digital Inverter (20yr warranty)",
      "Programs": "15",
      "Energy Rating": "5 Star",
      "Water Consumption": "52L per cycle",
      "Dimensions": "600 x 850 x 550 mm"
    }
  },
  {
    name: "LG 8kg 5 Star AI Direct Drive Washer Dryer",
    description: "AI Direct Drive • 6 Motion DD • Steam • TurboWash 360° • ThinQ Wi-Fi • Allergy Care • Inverter Direct Drive Motor (10yr warranty)",
    price: 38990,
    originalPrice: 49990,
    discount: 22,
    images: [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "Washing Machines",
    brand: "LG",
    rating: 4.6,
    reviewCount: 3450,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["7kg", "8kg", "9kg", "10.5kg"] }
    ],
    specs: {
      "Capacity": "8kg Wash / 5kg Dry",
      "Type": "Front Load Washer Dryer",
      "Motor": "Inverter Direct Drive (10yr warranty)",
      "Programs": "14",
      "Energy Rating": "5 Star",
      "Spin Speed": "1400 RPM",
      "Features": "Steam, TurboWash 360°, ThinQ Wi-Fi"
    }
  },
  {
    name: "Samsung 653L Side by Side Refrigerator RS76CG8003S9",
    description: "SpaceMax Technology • Twin Cooling Plus • Digital Inverter Compressor (20yr warranty) • Metal Cooling • Power Cool & Power Freeze • Wi-Fi Enabled • Water & Ice Dispenser",
    price: 89990,
    originalPrice: 109990,
    discount: 18,
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "Refrigerators",
    brand: "Samsung",
    rating: 4.6,
    reviewCount: 2340,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["550L", "653L", "700L"] },
      { name: "Color", values: ["Refined Inox", "Black Matte", "White"] }
    ],
    specs: {
      "Capacity": "653L",
      "Type": "Side by Side",
      "Compressor": "Digital Inverter (20yr warranty)",
      "Cooling": "Twin Cooling Plus",
      "Features": "Water & Ice Dispenser, Wi-Fi, Metal Cooling",
      "Energy Rating": "2 Star",
      "Dimensions": "912 x 1780 x 716 mm"
    }
  },
  {
    name: "LG 240L 3 Star Direct Cool Refrigerator GL-B252SPZ3",
    description: "Smart Inverter Compressor • Toughened Glass Shelves • Base Stand with Drawer • Anti-Bacterial Gasket • Smart Connect • Moist Balance Crisper",
    price: 18990,
    originalPrice: 22990,
    discount: 17,
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "Refrigerators",
    brand: "LG",
    rating: 4.4,
    reviewCount: 5670,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["190L", "215L", "240L", "260L"] }
    ],
    specs: {
      "Capacity": "240L",
      "Type": "Direct Cool Single Door",
      "Compressor": "Smart Inverter",
      "Energy Rating": "3 Star",
      "Shelves": "Toughened Glass",
      "Features": "Base Stand Drawer, Anti-Bacterial Gasket"
    }
  },
  {
    name: "Voltas 1.5 Ton 5 Star Split AC 185V Vectra Platina",
    description: "Inverter Compressor • 5 Star Energy Rating • Copper Condenser • Anti-Dust Filter • Turbo Cooling • Self Diagnosis • Sleep Mode • R32 Refrigerant",
    price: 37990,
    originalPrice: 49990,
    discount: 24,
    images: [
      "https://images.unsplash.com/photo-1634121024763-535a7f9d5b0c?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "ACs",
    brand: "Voltas",
    rating: 4.5,
    reviewCount: 3450,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["1 Ton", "1.5 Ton", "2 Ton"] },
      { name: "Star Rating", values: ["3 Star", "5 Star"] }
    ],
    specs: {
      "Capacity": "1.5 Ton",
      "Type": "Split Inverter AC",
      "Energy Rating": "5 Star (ISEER 5.0)",
      "Compressor": "Inverter",
      "Condenser": "100% Copper",
      "Refrigerant": "R32",
      "Features": "Turbo Cooling, Sleep Mode, Self Diagnosis"
    }
  },
  {
    name: "Daikin 1.5 Ton 5 Star Split AC FTKF50TV",
    description: "Inverter Swing Compressor • 5 Star • Copper Condenser • Coanda Airflow • Econo Mode • Power Chill • Indoor Unit Quiet Operation • R32",
    price: 42990,
    originalPrice: 55990,
    discount: 23,
    images: [
      "https://images.unsplash.com/photo-1634121024763-535a7f9d5b0c?auto=format&fit=crop&w=800&q=80"
    ],
    category: "appliances",
    subCategory: "ACs",
    brand: "Daikin",
    rating: 4.6,
    reviewCount: 2890,
    inStock: true,
    variants: [
      { name: "Capacity", values: ["1 Ton", "1.5 Ton", "1.8 Ton", "2 Ton"] }
    ],
    specs: {
      "Capacity": "1.5 Ton",
      "Type": "Split Inverter AC",
      "Energy Rating": "5 Star",
      "Compressor": "Inverter Swing",
      "Condenser": "Copper",
      "Refrigerant": "R32",
      "Features": "Coanda Airflow, Econo Mode, Power Chill"
    }
  },

  // FASHION
  {
    name: "Nike Air Max 270 React Men's Running Shoes",
    description: "Max Air 270 heel unit • React foam midsole • Breathable mesh upper • Rubber outsole with traction • Pull tab • Lightweight",
    price: 8995,
    originalPrice: 12995,
    discount: 31,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Footwear",
    brand: "Nike",
    rating: 4.6,
    reviewCount: 12340,
    inStock: true,
    variants: [
      { name: "Size", values: ["6", "7", "8", "9", "10", "11", "12"] },
      { name: "Color", values: ["Black/White", "White/Black", "Blue/Orange", "Gray/Red"] }
    ],
    specs: {
      "Category": "Men's Running Shoes",
      "Upper": "Mesh with synthetic overlays",
      "Midsole": "React foam + Max Air",
      "Outsole": "Rubber",
      "Closure": "Lace-up",
      "Weight": "~290g (size 9)"
    }
  },
  {
    name: "Adidas Ultraboost 22 Running Shoes",
    description: "Linear Energy Push (LEP) system • Boost midsole • Primeknit+ upper • Continental™ rubber outsole • 30% recycled content • Tailored fibre placement",
    price: 14999,
    originalPrice: 18999,
    discount: 21,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Footwear",
    brand: "Adidas",
    rating: 4.7,
    reviewCount: 8760,
    inStock: true,
    variants: [
      { name: "Size", values: ["6", "7", "8", "9", "10", "11", "12"] },
      { name: "Color", values: ["Core Black", "Cloud White", "Solar Red", "Legend Ink"] }
    ],
    specs: {
      "Category": "Men's Running Shoes",
      "Upper": "Primeknit+",
      "Midsole": "Boost + LEP",
      "Outsole": "Continental™ Rubber",
      "Drop": "10mm",
      "Weight": "~315g (size 9)"
    }
  },
  {
    name: "Levi's 511 Slim Fit Men's Jeans",
    description: "Slim fit through hip and thigh • Stretch fabric for comfort • Classic 5-pocket styling • Zip fly with button closure • Levi's branded hardware • Machine washable",
    price: 1999,
    originalPrice: 3499,
    discount: 43,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Men",
    brand: "Levi's",
    rating: 4.4,
    reviewCount: 23450,
    inStock: true,
    variants: [
      { name: "Size", values: ["28", "30", "32", "34", "36", "38", "40", "42"] },
      { name: "Color", values: ["Dark Blue", "Medium Blue", "Light Blue", "Black", "Grey"] }
    ],
    specs: {
      "Fit": "Slim",
      "Fabric": "99% Cotton, 1% Elastane",
      "Weight": "12 oz denim",
      "Pockets": "5-pocket",
      "Fly": "Zip fly",
      "Care": "Machine wash cold"
    }
  },
  {
    name: "Puma Men's Graphic Printed T-Shirt",
    description: "Soft cotton blend • Regular fit • Crew neck • Short sleeves • Puma logo graphic • Machine washable • Suitable for casual wear",
    price: 599,
    originalPrice: 1299,
    discount: 54,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Men",
    brand: "Puma",
    rating: 4.2,
    reviewCount: 8900,
    inStock: true,
    variants: [
      { name: "Size", values: ["S", "M", "L", "XL", "XXL"] },
      { name: "Color", values: ["Black", "White", "Navy", "Grey Melange", "Olive"] }
    ],
    specs: {
      "Fit": "Regular",
      "Fabric": "100% Cotton",
      "Neck": "Crew neck",
      "Sleeve": "Short sleeve",
      "Pattern": "Graphic print",
      "Care": "Machine wash"
    }
  },
  {
    name: "Titan Analog Silver Dial Men's Watch",
    description: "Stainless steel case & strap • Silver dial • Quartz movement • Water resistant 50m • Scratch resistant mineral glass • 2-year warranty",
    price: 3495,
    originalPrice: 4995,
    discount: 30,
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Watches",
    brand: "Titan",
    rating: 4.5,
    reviewCount: 6780,
    inStock: true,
    variants: [
      { name: "Strap", values: ["Stainless Steel", "Leather Brown", "Leather Black", "Mesh"] }
    ],
    specs: {
      "Case Material": "Stainless Steel",
      "Strap Material": "Stainless Steel",
      "Dial Color": "Silver",
      "Movement": "Quartz",
      "Water Resistance": "50 meters",
      "Glass": "Mineral",
      "Case Diameter": "40mm",
      "Warranty": "2 Years"
    }
  },
  {
    name: "Fastrack Reflex Vox Smartwatch",
    description: "1.69\" HD Display • Bluetooth Calling • 100+ Watch Faces • 24/7 Heart Rate & SpO2 • Sleep Tracking • 100+ Sports Modes • 7 Days Battery • IP68 • Voice Assistant",
    price: 3995,
    originalPrice: 6995,
    discount: 43,
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80"
    ],
    category: "fashion",
    subCategory: "Watches",
    brand: "Fastrack",
    rating: 4.3,
    reviewCount: 12340,
    inStock: true,
    variants: [
      { name: "Color", values: ["Black", "Blue", "Pink", "Green"] }
    ],
    specs: {
      "Display": "1.69\" HD (240x280)",
      "Battery": "7 Days Typical",
      "Sensors": "Heart Rate, SpO2, Sleep, Stress",
      "Sports Modes": "100+",
      "Water Resistance": "IP68",
      "Connectivity": "Bluetooth 5.1",
      "Features": "Bluetooth Calling, Voice Assistant"
    }
  },

  // HOME & FURNITURE
  {
    name: "Wakefit Orthopedic Memory Foam Mattress Queen",
    description: "NextGen Memory Foam • 7-zone pressure relief • Medium-firm feel • Removable washable cover • 100-night trial • 10 year warranty • CertiPUR-US certified",
    price: 18999,
    originalPrice: 28999,
    discount: 34,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505893837707-2b779289f331?auto=format&fit=crop&w=800&q=80"
    ],
    category: "home",
    subCategory: "Furniture",
    brand: "Wakefit",
    rating: 4.5,
    reviewCount: 12300,
    inStock: true,
    variants: [
      { name: "Size", values: ["Single", "Double", "Queen", "King"] },
      { name: "Thickness", values: ["6 inch", "8 inch", "10 inch"] }
    ],
    specs: {
      "Size": "Queen (72x60x8 inch)",
      "Top Layer": "2 inch NextGen Memory Foam",
      "Base Layer": "6 inch High Resilience Foam",
      "Firmness": "Medium-firm (6/10)",
      "Cover": "Removable, washable",
      "Trial": "100 nights risk-free",
      "Warranty": "10 years",
      "Certification": "CertiPUR-US"
    }
  },
  {
    name: "Nilkamal Matt 4-Seater Dining Table Set",
    description: "Engineered wood • Matt finish • 4 chairs included • Spacious tabletop • Easy assembly • Scratch resistant • 1 year warranty",
    price: 12990,
    originalPrice: 18990,
    discount: 32,
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80"
    ],
    category: "home",
    subCategory: "Furniture",
    brand: "Nilkamal",
    rating: 4.3,
    reviewCount: 5670,
    inStock: true,
    variants: [
      { name: "Color", values: ["Walnut", "Wenge", "Teak", "White"] }
    ],
    specs: {
      "Material": "Engineered Wood",
      "Finish": "Matt",
      "Seating": "4 Seater",
      "Table Dimensions": "120 x 75 x 75 cm",
      "Chair Dimensions": "42 x 45 x 90 cm",
      "Warranty": "1 Year"
    }
  },
  {
    name: "Godrej Interio 3-Seater Fabric Sofa",
    description: "Premium fabric upholstery • High-density foam • Solid wood frame • Pocket spring • Removable covers • 3-year warranty • Easy assembly",
    price: 24990,
    originalPrice: 35990,
    discount: 31,
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    ],
    category: "home",
    subCategory: "Furniture",
    brand: "Godrej Interio",
    rating: 4.4,
    reviewCount: 3450,
    inStock: true,
    variants: [
      { name: "Color", values: ["Grey", "Beige", "Navy Blue", "Mustard", "Teal"] },
      { name: "Configuration", values: ["3-Seater", "2-Seater", "1+2+3 Seater"] }
    ],
    specs: {
      "Upholstery": "Premium Fabric",
      "Frame": "Solid Wood",
      "Seating": "High-density Foam + Pocket Spring",
      "Configuration": "3-Seater",
      "Dimensions": "210 x 85 x 75 cm",
      "Warranty": "3 Years"
    }
  },

  // BEAUTY
  {
    name: "Lakmé Absolute Matte Mousse Lip Color (402 Red Alert)",
    description: "Lightweight mousse texture • Intense color payoff • 8-hour long wear • Non-drying formula • Vitamin E enriched • Travel-friendly packaging",
    price: 425,
    originalPrice: 625,
    discount: 32,
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80"
    ],
    category: "beauty",
    subCategory: "Makeup",
    brand: "Lakmé",
    rating: 4.3,
    reviewCount: 15600,
    inStock: true,
    variants: [
      { name: "Shade", values: ["402 Red Alert", "401 Rose Petal", "403 Wine Stain", "404 Pink Pout", "405 Coral Crush", "406 Nude Blush"] }
    ],
    specs: {
      "Type": "Liquid Lipstick",
      "Finish": "Matte",
      "Shade": "402 Red Alert",
      "Weight": "5.5g",
      "Wear Time": "Up to 8 hours",
      "Key Ingredient": "Vitamin E"
    }
  },
  {
    name: "The Ordinary Niacinamide 10% + Zinc 1% Serum",
    description: "High-strength vitamin and mineral blemish formula • Reduces congestion • Balances sebum • Improves skin texture • 30ml",
    price: 650,
    originalPrice: 850,
    discount: 24,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    ],
    category: "beauty",
    subCategory: "Skincare",
    brand: "The Ordinary",
    rating: 4.6,
    reviewCount: 23450,
    inStock: true,
    variants: [
      { name: "Size", values: ["30ml", "60ml"] }
    ],
    specs: {
      "Type": "Serum",
      "Key Ingredients": "Niacinamide 10%, Zinc PCA 1%",
      "Volume": "30ml",
      "Skin Type": "All skin types",
      "Benefits": "Reduces blemishes, controls oil, minimizes pores"
    }
  },
  {
    name: "Mamaearth Onion Hair Oil for Hair Growth",
    description: "Onion seed oil • Almond oil • Bhringraj • Redensyl • Reduces hair fall • Promotes regrowth • Nourishes scalp • No harmful chemicals • Dermatologically tested",
    price: 349,
    originalPrice: 599,
    discount: 42,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae6b?auto=format&fit=crop&w=800&q=80"
    ],
    category: "beauty",
    subCategory: "Haircare",
    brand: "Mamaearth",
    rating: 4.4,
    reviewCount: 34560,
    inStock: true,
    variants: [
      { name: "Size", values: ["100ml", "200ml", "500ml"] }
    ],
    specs: {
      "Type": "Hair Oil",
      "Key Ingredients": "Onion Seed Oil, Almond Oil, Bhringraj, Redensyl",
      "Volume": "200ml",
      "Benefits": "Reduces hair fall, promotes growth, nourishes scalp",
      "Free From": "Sulfates, Parabens, Mineral Oil, Silicones"
    }
  },

  // GROCERY
  {
    name: "India Gate Classic Basmati Rice 5kg",
    description: "Premium aged basmati rice • Long grain • Aromatic • Non-sticky • Perfect for biryani & pulao • 1 year aged",
    price: 599,
    originalPrice: 699,
    discount: 14,
    images: [
      "https://images.unsplash.com/photo-1586201375585-0a4b57e0c82e?auto=format&fit=crop&w=800&q=80"
    ],
    category: "grocery",
    subCategory: "Food",
    brand: "India Gate",
    rating: 4.7,
    reviewCount: 12340,
    inStock: true,
    variants: [
      { name: "Weight", values: ["1kg", "5kg", "10kg", "25kg"] }
    ],
    specs: {
      "Type": "Basmati Rice",
      "Weight": "5kg",
      "Grain": "Long grain",
      "Aging": "1 year aged",
      "Best For": "Biryani, Pulao, Daily cooking"
    }
  },
  {
    name: "Aashirvaad Superior MP Atta 10kg",
    description: "100% whole wheat • High fiber • Soft rotis • Rich in nutrients • Selectively sourced • 3-step cleaning process",
    price: 449,
    originalPrice: 520,
    discount: 14,
    images: [
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d0262?auto=format&fit=crop&w=800&q=80"
    ],
    category: "grocery",
    subCategory: "Food",
    brand: "Aashirvaad",
    rating: 4.6,
    reviewCount: 23450,
    inStock: true,
    variants: [
      { name: "Weight", values: ["1kg", "5kg", "10kg", "20kg"] }
    ],
    specs: {
      "Type": "Whole Wheat Atta",
      "Weight": "10kg",
      "Fiber": "High",
      "Best For": "Soft Rotis, Parathas, Puris"
    }
  },
  {
    name: "Tata Salt Iodized 1kg",
    description: "Vacuum evaporated • Iodized • Pure & hygienic • Free flowing • Essential for thyroid health • Trusted since 1983",
    price: 28,
    originalPrice: 30,
    discount: 7,
    images: [
      "https://images.unsplash.com/photo-1582735141079-5a7abc7d99de?auto=format&fit=crop&w=800&q=80"
    ],
    category: "grocery",
    subCategory: "Food",
    brand: "Tata Salt",
    rating: 4.8,
    reviewCount: 34560,
    inStock: true,
    variants: [
      { name: "Weight", values: ["500g", "1kg", "2kg"] }
    ],
    specs: {
      "Type": "Iodized Salt",
      "Weight": "1kg",
      "Process": "Vacuum Evaporated",
      "Benefit": "Iodine for thyroid health"
    }
  },
  {
    name: "Amul Butter 500g",
    description: "Made from fresh cream • Rich taste • Salted • Perfect for bread, paratha, cooking • India's favorite butter since 1946",
    price: 265,
    originalPrice: 285,
    discount: 7,
    images: [
      "https://images.unsplash.com/photo-1589984942444-0e4c5b8a0d8e?auto=format&fit=crop&w=800&q=80"
    ],
    category: "grocery",
    subCategory: "Food",
    brand: "Amul",
    rating: 4.8,
    reviewCount: 45670,
    inStock: true,
    variants: [
      { name: "Weight", values: ["100g", "200g", "500g"] },
      { name: "Type", values: ["Salted", "Unsalted"] }
    ],
    specs: {
      "Type": "Salted Butter",
      "Weight": "500g",
      "Source": "Fresh Cream",
      "Shelf Life": "9 months (frozen)"
    }
  },
  {
    name: "Nestlé MILKMAID Sweetened Condensed Milk 400g",
    description: "Rich & creamy • Perfect for desserts • Ready to use • No preservatives • Vegetarian • Trusted brand",
    price: 145,
    originalPrice: 155,
    discount: 6,
    images: [
      "https://images.unsplash.com/photo-1628840042765-356c9070952c?auto=format&fit=crop&w=800&q=80"
    ],
    category: "grocery",
    subCategory: "Food",
    brand: "Nestlé",
    rating: 4.7,
    reviewCount: 23450,
    inStock: true,
    variants: [
      { name: "Weight", values: ["200g", "400g", "800g"] }
    ],
    specs: {
      "Type": "Sweetened Condensed Milk",
      "Weight": "400g",
      "Fat": "8%",
      "Usage": "Desserts, Beverages, Baking"
    }
  }
];

async function main() {
  console.log("🌱 Starting database seed...");

  // Clear existing data (optional - comment out to keep existing)
  console.log("🧹 Cleaning existing data...");
  await prisma.order.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();
  console.log("✅ Cleaned existing data");

  // Create demo user
  console.log("👤 Creating demo user...");
  const hashedPassword = await hashPassword("demo123");
  const user = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@megamart.com",
      password: hashedPassword,
      role: "USER"
    }
  });
  console.log(`✅ Created demo user: ${user.email} (password: demo123)`);

  // Create admin user
  const adminPassword = await hashPassword("admin123");
  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@megamart.com",
      password: adminPassword,
      role: "ADMIN"
    }
  });
  console.log(`✅ Created admin user: ${admin.email} (password: admin123)`);

  // Insert products
  console.log(`📦 Inserting ${realProducts.length} products...`);
  let inserted = 0;
  for (const product of realProducts) {
    try {
      await prisma.product.create({ data: product });
      inserted++;
      if (inserted % 10 === 0) {
        console.log(`  ... inserted ${inserted}/${realProducts.length} products`);
      }
    } catch (error) {
      console.error(`❌ Failed to insert ${product.name}:`, error);
    }
  }

  console.log(`\n🎉 Seed completed successfully!`);
  console.log(`📊 Summary:`);
  console.log(`   - Products: ${inserted}/${realProducts.length}`);
  console.log(`   - Users: 2 (demo@megamart.com / admin@megamart.com)`);
  console.log(`\n🔐 Login credentials:`);
  console.log(`   Demo: demo@megamart.com / demo123`);
  console.log(`   Admin: admin@megamart.com / admin123`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });