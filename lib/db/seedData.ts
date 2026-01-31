// lib/db/seedData.ts
import mongoose from 'mongoose';
import connectDB from '../db/mongodb';
import Product from '../models/Product';
import { Category } from '../models/Category';

// Define a type for category document
type CategoryDocument = {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: string;
  description: string;
};

const seedData = async () => {
  try {
    console.log('🔄 2025 Seed Process: Connecting to database...');
    await connectDB();
    
    // 1. Clear existing data to prevent duplicates
    console.log('🧹 Clearing existing data...');
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    // 2. Seed categories
    console.log('🌱 Seeding categories...');
    const categories = await Category.insertMany([
      { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and electronics' },
      { name: 'Tools', slug: 'tools', description: 'Heavy duty automotive tools' },
      { name: 'Accessories', slug: 'accessories', description: 'General car accessories' },
      { name: 'Interior Accessories', slug: 'interior-accessories', description: 'Car interior enhancements' },
      { name: 'Electrical', slug: 'electrical', description: 'Batteries, chargers, and cables' },
      { name: 'Auto Lights', slug: 'auto-lights', description: 'Headlights and fog lights' },
      { name: 'Suspension', slug: 'suspension', description: 'Hubs, shocks, and suspension parts' },
      { name: 'Brake Parts', slug: 'brake-parts', description: 'Pads, discs, and braking systems' },
      { name: 'Engine Parts', slug: 'engine-parts', description: 'Oils, filters, and engine components' },
      { name: 'Auto Cleaning', slug: 'auto-cleaning', description: 'Cleaning kits and detailing' },
      { name: 'Batteries', slug: 'batteries', description: 'Car and deep cycle batteries' },
    ]);
    
    // Create a map for easier category lookup
    const categoryMap = categories.reduce((map: Record<string, mongoose.Types.ObjectId>, category: CategoryDocument) => {
      map[category.slug] = category._id;
      return map;
    }, {});
    
    // 3. Define products with updated 'isNewArrival' property
const productsData = [

  // ================= TOOLS =================
  {
    name: '2 Ton Heavy-Duty Scissor Car Jack',
    slug: '2-ton-heavy-duty-scissor-car-jack',
    description: 'Universal low profile scissor jack with safety lock, fits most cars and SUVs.',
    shortDescription: 'Universal 2-ton scissor jack for sedans and hatchbacks',
    price: 299,
    originalPrice: 490,
    discount: 23,
    category: categoryMap['tools'],
    stock: 50,
    images: ['/products/scissor-jack-2ton.jpg'],
    specifications: { loadCapacity: '2000kg', material: 'Steel' },
    features: ['High-grade steel', 'Corrosion-resistant', 'Compact storage'],
    brand: 'Universal',
    sku: 'MAC-JACK-2T',
    rating: 4.6,
    reviewCount: 94,
    sales: 412,
    tags: ['Jack', 'Car Tools', 'Emergency'],
    shipping: { weight: 3800, freeShipping: true },
    warranty: { period: '1 year', type: 'Manufacturer' },
    isFeatured: true,
    isNewArrival: false,
    status: 'active',
  },

  // ================= SECURITY ACCESSORIES =================
  {
    name: 'Double Rod Heavy-Duty Steering Wheel Lock',
    slug: 'double-rod-heavy-duty-steering-wheel-lock',
    description: 'Anti-theft steering wheel lock with hardened steel rods.',
    shortDescription: 'Double rod steering wheel lock for maximum security',
    price: 690,
    originalPrice: 990,
    discount: 22,
    category: categoryMap['accessories'],
    stock: 30,
    images: ['/products/steering-wheel-lock.jpg'],
    specifications: { material: 'Hardened Steel', lockType: 'Double Rod' },
    features: ['Double locking', 'Visual deterrent', 'Two keys included'],
    brand: 'Universal',
    sku: 'MAC-SWL-DR',
    rating: 4.7,
    reviewCount: 71,
    sales: 198,
    tags: ['Security', 'Anti-Theft', 'Steering Lock'],
    shipping: { weight: 1500, freeShipping: true },
    warranty: { period: '2 years', type: 'Manufacturer' },
    isFeatured: true,
    isNewArrival: false,
    status: 'active',
  },

  // ================= INTERIOR =================
  {
    name: '4-Piece Universal Car Floor Mats',
    slug: '4-piece-universal-car-floor-mats',
    description: 'Heavy duty trimmable rubber mats for universal fit protection.',
    shortDescription: 'Universal rubber floor mats for all car models',
    price: 490,
    originalPrice: 890,
    discount: 29,
    category: categoryMap['interior-accessories'],
    stock: 150,
    images: ['/products/universal-car-floor-mats.jpg'],
    specifications: { material: 'Rubber', color: 'Black' },
    features: ['Anti-slip backing', 'Easy to clean', 'Trimmable'],
    brand: 'CarPro',
    sku: 'CP-MATS-UNI',
    rating: 4.5,
    reviewCount: 89,
    sales: 342,
    tags: ['Mats', 'Interior', 'Protection'],
    shipping: { weight: 2500, freeShipping: true },
    warranty: { period: '1 year', type: 'Manufacturer' },
    isFeatured: false,
    isNewArrival: true,
    status: 'active',
  },

  // ================= ELECTRICAL =================
  {
  name: 'BMW X5 Left Headlight (OEM Replacement)',
  slug: 'bmw-x5-left-headlight',
  description: 'High-quality left headlight for BMW X5 models, designed as a direct OEM replacement for reliable performance and optimal illumination.',
  shortDescription: 'Left headlight for BMW X5',
  price: 9500,
  originalPrice: 16000,
  discount: 19,
  category: categoryMap['auto-lights'],
  stock: 40,
  images: ['/products/bmw-x5-left-headlight.png'],
  specifications: {
    type: 'LED Headlight Assembly',
    position: 'Left',
    fitment: 'Direct OEM replacement',
    voltage: '12V',
    compatibleModels: ['BMW X5']
  },
  features: [
    'Bright and uniform illumination',
    'OEM fitment',
    'Durable construction',
    'Enhances vehicle safety'
  ],
  brand: 'BMW Genuine / OEM',
  sku: 'BMW-X5-LH-LED',
  rating: 4.8,
  reviewCount: 65,
  sales: 120,
  tags: ['BMW', 'Headlight', 'LED', 'Auto Light', 'X5'],
  shipping: { weight: 4000, freeShipping: true },
  warranty: { period: '2 years', type: 'Manufacturer Warranty' },
  isFeatured: true,
  isNewArrival: true,
  status: 'active',
},

  // ================= LIGHTS =================
  {
  name: 'LED Rear Lamp Assembly for BMW 520i, 530i, 540i, G38, M5 F90 (2017-2020)',
  slug: 'led-rear-lamp-bmw-520i-530i-540i-g38-m5-f90',
  description: 'High-quality LED rear lamp assembly for BMW 520i, 530i, 540i, G38, and M5 F90 models (2017-2020). Ensures bright, uniform illumination for enhanced safety and modern styling.',
  shortDescription: 'LED rear lamp assembly for BMW 2017-2020 models',
  price: 6500,
  originalPrice: 11000,
  discount: 19,
  category: categoryMap['auto-lights'],
  stock: 50,
  images: ['/products/led-rear-lamp-bmw.png'],
  specifications: {
    type: 'LED Rear Lamp Assembly',
    compatibleModels: ['520i', '530i', '540i', 'G38', 'M5 F90'],
    years: '2017-2020',
    voltage: '12V',
    fitment: 'Direct OEM replacement'
  },
  features: [
    'Bright uniform LED illumination',
    'OEM fitment',
    'Durable & long-lasting',
    'Enhances vehicle safety'
  ],
  brand: 'BrightCar',
  sku: 'BC-LED-RL-BMW',
  rating: 4.8,
  reviewCount: 42,
  sales: 96,
  tags: ['BMW', 'LED Rear Lamp', 'Auto Light', 'Safety'],
  shipping: { weight: 1200, freeShipping: true },
  warranty: { period: '2 years', type: 'Manufacturer Warranty' },
  isFeatured: true,
  isNewArrival: true,
  status: 'active',
},

  // ================= BATTERIES =================
  {
  name: 'Energizer 12V 60Ah Lead-Acid Automotive Battery',
  slug: 'energizer-12v-60ah-lead-acid-battery',
  description: 'High-quality 12V 60Ah lead-acid battery by Energizer, designed for reliable starting power and long-lasting performance in most vehicles.',
  shortDescription: '12V 60Ah Energizer lead-acid car battery',
  price: 2200,
  originalPrice: 3000,
  discount: 16,
  category: categoryMap['batteries'],
  stock: 60,
  images: ['/products/energizer.webp'],
  specifications: {
    voltage: '12V',
    capacity: '60Ah',
    type: 'Lead Acid',
    brand: 'Energizer'
  },
  features: ['Maintenance-free', 'High cranking power', 'Durable', 'Reliable performance'],
  brand: 'Energizer',
  sku: 'EN-BAT-12V60',
  rating: 4.6,
  reviewCount: 85,
  sales: 178,
  tags: ['Battery', 'Car', 'Lead-Acid', 'Automotive'],
  shipping: { weight: 18000, freeShipping: false },
  warranty: { period: '1 year', type: 'Manufacturer Warranty' },
  isFeatured: false,
  isNewArrival: false,
  status: 'active',
},

  // ================= DRIVETRAIN =================
  {
    name: 'Tripod Joint for Toyota Quest',
    slug: 'tripod-joint-for-toyota-quest',
    description: 'Inner CV tripod joint designed for smooth power transfer and reduced drivetrain vibration.',
    shortDescription: 'Inner CV tripod joint for Toyota Quest',
    price: 499,
    originalPrice: 650,
    discount: 29,
    category: categoryMap['suspension'],
    stock: 120,
    images: ['/products/tripod-joint.jpg'],
    specifications: { position: 'Inner CV Joint', material: 'Hardened Steel' },
    features: ['Smooth torque transfer', 'OEM fitment', 'High durability'],
    brand: 'MacShap',
    sku: 'TJ-TY-QUEST-001',
    rating: 4.7,
    reviewCount: 64,
    sales: 145,
    tags: ['Toyota', 'Tripod Joint', 'CV Joint'],
    shipping: { weight: 1200, freeShipping: true },
    warranty: { period: '6 months', type: 'Manufacturer' },
    isFeatured: true,
    isNewArrival: true,
    status: 'active',
  },

  // ================= BRAKES =================
  {
    name: 'BMW Front Brake Disc 300mm (2PCS Set)',
    slug: 'bmw-front-brake-disc-300mm-pair',
    description: 'OEM-spec front brake discs engineered for heat dissipation and strong braking performance.',
    shortDescription: '300mm BMW front brake discs',
    price: 1400,
    originalPrice: 2000,
    discount: 20,
    category: categoryMap['brake-parts'],
    stock: 40,
    images: ['/products/bmw-brake-disc.jpg'],
    specifications: { diameter: '300mm', material: 'Cast Iron' },
    features: ['Precision machined', 'Heat resistant', 'Long lifespan'],
    brand: 'BrakeMaster',
    sku: 'BM-BR-300',
    rating: 4.5,
    reviewCount: 72,
    sales: 134,
    tags: ['BMW', 'Brake Disc', 'Brakes'],
    shipping: { weight: 10000, freeShipping: true },
    warranty: { period: '1 year', type: 'Manufacturer' },
    isFeatured: false,
    isNewArrival: false,
    status: 'active',
  },

  // ================= SUSPENSION =================
  {
    name: 'Front Shock Absorber – Mercedes-Benz W203',
    slug: 'front-shock-absorber-mercedes-w203',
    description: 'OEM replacement shock absorber for Mercedes W203 C-Class.',
    shortDescription: 'Front shock absorber for Mercedes W203',
    price: 2250,
    originalPrice: 3800,
    discount: 16,
    category: categoryMap['suspension'],
    stock: 35,
    images: ['/products/w203-shocks.jpg'],
    specifications: { position: 'Front', type: 'Gas Hydraulic' },
    features: ['Enhanced damping', 'OEM fitment', 'Durable'],
    brand: 'RideMax',
    sku: 'RM-W203-FRONT',
    rating: 4.6,
    reviewCount: 55,
    sales: 89,
    tags: ['Mercedes', 'Shock Absorber', 'Suspension'],
    shipping: { weight: 15000, freeShipping: true },
    warranty: { period: '2 years', type: 'Manufacturer' },
    isFeatured: true,
    isNewArrival: true,
    status: 'active',
  },

  // ================= ELECTRONICS =================
  {
    name: 'USB Car Charger Dual Port 30W',
    slug: 'usb-car-charger-dual-port-30w',
    description: 'Compact dual port USB charger for fast charging devices.',
    shortDescription: '30W dual USB charger',
    price: 499,
    originalPrice: 699,
    discount: 33,
    category: categoryMap['electrical'],
    stock: 200,
    images: ['/products/usb-charger.webp'],
    specifications: { output: '30W', ports: 2 },
    features: ['Fast charge', 'Compact design', 'Overload protection'],
    brand: 'MacShap',
    sku: 'CP-USB-30W',
    rating: 4.7,
    reviewCount: 112,
    sales: 410,
    tags: ['USB', 'Charger', 'Electrical'],
    shipping: { weight: 150, freeShipping: true },
    warranty: { period: '1 year', type: 'Manufacturer' },
    isFeatured: false,
    isNewArrival: true,
    status: 'active',
  },

  // ================= ACCESSORIES =================
  {
    name: 'All-Weather Car Cover',
    slug: 'all-weather-car-cover',
    description: 'Durable cover to protect vehicle from sun, rain, and dust.',
    shortDescription: 'Universal waterproof car cover',
    price: 420,
    originalPrice: 650,
    discount: 30,
    category: categoryMap['accessories'],
    stock: 90,
    images: ['/products/carcover.jpg'],
    specifications: { material: 'Polyester', size: 'Universal' },
    features: ['UV protection', 'Waterproof', 'Breathable'],
    brand: 'CoverMax',
    sku: 'CM-COVER-AW',
    rating: 4.4,
    reviewCount: 48,
    sales: 102,
    tags: ['Car Cover', 'Protection'],
    shipping: { weight: 1200, freeShipping: true },
    warranty: { period: '6 months', type: 'Manufacturer' },
    isFeatured: false,
    isNewArrival: true,
    status: 'active',
  },

  // ================= ENGINE =================
  {
    name: 'Engine Oil 5W-30 Synthetic 4L',
    slug: 'engine-oil-5w30-synthetic-4l',
    description: 'Fully synthetic engine oil for optimal engine protection.',
    shortDescription: '5W-30 synthetic oil 4L',
    price: 450,
    originalPrice: 550,
    discount: 20,
    category: categoryMap['engine-parts'],
    stock: 180,
    images: ['/products/synthetic-oil.jpg'],
    specifications: { viscosity: '5W-30', type: 'Synthetic', volume: '4L' },
    features: ['Reduces wear', 'Fuel efficient', 'High-temp protection'],
    brand: 'EnginePro',
    sku: 'EP-OIL-5W30-4L',
    rating: 4.6,
    reviewCount: 97,
    sales: 320,
    tags: ['Engine Oil', 'Maintenance'],
    shipping: { weight: 4000, freeShipping: true },
    warranty: { period: '1 year', type: 'Manufacturer' },
    isFeatured: true,
    isNewArrival: true,
    status: 'active',
  },
  {
  name: 'Radiator Fan for Mercedes W204 & X204',
  slug: 'radiator-fan-mercedes-w204-x204',
  description: 'High-quality radiator cooling fan designed for Mercedes-Benz W204 and X204 models. Ensures efficient airflow to prevent engine overheating, compatible with M271, M274, OM646, OM651, M272, and M276 engines.',
  shortDescription: 'Radiator cooling fan for Mercedes W204 & X204',
  price: 2800,
  originalPrice: 4500,
  discount: 20,
  category: categoryMap['engine-parts'],
  stock: 75,
  images: ['/products/radiator-w204-x204-m270.jpg'],
  specifications: {
    type: 'Electric Radiator Fan Assembly',
    material: 'High-strength Plastic & Aluminum',
    voltage: '12V',
    compatibility: 'Mercedes W204 & X204 (M271, M274, OM646, OM651, M272, M276 engines)',
    fitment: 'Direct OEM replacement'
  },
  features: [
    'Efficient engine cooling',
    'Prevents overheating',
    'OEM fitment',
    'Durable construction',
    'Long service life'
  ],
  brand: 'MacShap',
  sku: 'MF-RF-W204X204',
  rating: 4.7,
  reviewCount: 54,
  sales: 78,
  tags: ['Radiator Fan', 'Mercedes', 'Cooling', 'Engine Parts'],
  shipping: { weight: 3500, freeShipping: true },
  warranty: { period: '1 year', type: 'Manufacturer Warranty' },
  isFeatured: true,
  isNewArrival: true,
  status: 'active',
},

];

    // 4. Insert products into database
    console.log('📦 Seeding products...');
    await Product.insertMany(productsData);

    console.log('✅ Seed completed successfully!');
    console.log(`📊 Categories created: ${categories.length}`);
    console.log(`📊 Products created: ${productsData.length}`);
    
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

// Execute the seed function
seedData();