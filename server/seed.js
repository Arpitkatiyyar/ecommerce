const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

dotenv.config();

const sampleProducts = [
  {
    name: 'Urban Runner Sneakers',
    description: 'Lightweight sneakers designed for all-day comfort and streetwear style.',
    category: 'Footwear',
    brand: 'Stride',
    price: 79.99,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Classic Denim Jacket',
    description: 'A timeless denim layer with a modern fit and premium stitching.',
    category: 'Apparel',
    brand: 'Northline',
    price: 64.5,
    stock: 28,
    imageUrl: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track workouts, heart rate, sleep, and notifications in one place.',
    category: 'Wearables',
    brand: 'PulsePro',
    price: 129.99,
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Noise Cancelling Headphones',
    description: 'Immersive over-ear sound with balanced bass and active noise cancelling.',
    category: 'Electronics',
    brand: 'EchoWave',
    price: 149.0,
    stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Minimal Leather Wallet',
    description: 'Slim RFID wallet crafted from durable vegan leather.',
    category: 'Accessories',
    brand: 'Crafted',
    price: 24.99,
    stock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Premium Office Chair',
    description: 'Ergonomic chair with lumbar support for long work sessions.',
    category: 'Furniture',
    brand: 'WorkWell',
    price: 219.0,
    stock: 14,
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Double-walled bottle that keeps drinks cold or hot for hours.',
    category: 'Lifestyle',
    brand: 'HydroMax',
    price: 19.95,
    stock: 100,
    imageUrl: 'https://images.unsplash.com/photo-1526406915894-8f4c3d8b9b9e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with deep bass and waterproof construction.',
    category: 'Electronics',
    brand: 'BoomBox',
    price: 59.9,
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cotton Hoodie',
    description: 'Soft brushed hoodie for everyday casual wear.',
    category: 'Apparel',
    brand: 'Northline',
    price: 39.99,
    stock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Gaming Mouse',
    description: 'Responsive mouse with customizable DPI and RGB accents.',
    category: 'Electronics',
    brand: 'PixelForge',
    price: 44.99,
    stock: 33,
    imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of four modern mugs with a matte finish.',
    category: 'Kitchen',
    brand: 'HomeCraft',
    price: 29.99,
    stock: 55,
    imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Backpack Pro',
    description: 'Spacious backpack with laptop sleeve and water-resistant fabric.',
    category: 'Accessories',
    brand: 'TrailMate',
    price: 54.0,
    stock: 42,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Smart LED Lamp',
    description: 'App-controlled desk lamp with warm and cool lighting modes.',
    category: 'Home',
    brand: 'GlowLab',
    price: 34.5,
    stock: 29,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Wireless Earbuds',
    description: 'Compact earbuds with fast pairing and rich stereo sound.',
    category: 'Electronics',
    brand: 'EchoWave',
    price: 89.99,
    stock: 48,
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Running Shorts',
    description: 'Breathable shorts for gym, jogging, and daily movement.',
    category: 'Apparel',
    brand: 'Stride',
    price: 27.5,
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Desk Plant Kit',
    description: 'Small indoor plant kit for a refreshing work desk setup.',
    category: 'Home',
    brand: 'Verdant',
    price: 22.0,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Digital Kitchen Scale',
    description: 'Accurate scale for meal prep and baking.',
    category: 'Kitchen',
    brand: 'HomeCraft',
    price: 17.99,
    stock: 31,
    imageUrl: 'https://images.unsplash.com/photo-1518441902117-f0a8b2f5f3c2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Travel Duffel Bag',
    description: 'Weekend duffel with durable straps and spacious compartment.',
    category: 'Accessories',
    brand: 'TrailMate',
    price: 68.0,
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Desk Organizer Set',
    description: 'Keep stationery and essentials neatly arranged.',
    category: 'Home',
    brand: 'WorkWell',
    price: 26.75,
    stock: 36,
    imageUrl: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Graphic Tee',
    description: 'Relaxed-fit cotton tee with a bold minimalist print.',
    category: 'Apparel',
    brand: 'Northline',
    price: 21.99,
    stock: 80,
    imageUrl: 'https://images.unsplash.com/photo-1503342394122-9f1a5db8b3f1?auto=format&fit=crop&w=1200&q=80',
  },
];

const seedUsers = [
  { name: 'Admin User', email: 'admin@example.com', password: 'Admin@123', role: 'admin' },
  { name: 'Aarav Sharma', email: 'aarav@example.com', password: 'User@123', role: 'user' },
  { name: 'Meera Singh', email: 'meera@example.com', password: 'User@123', role: 'user' },
  { name: 'Kabir Khan', email: 'kabir@example.com', password: 'User@123', role: 'user' },
];

const seedDatabase = async ({ connect = true } = {}) => {
  if (connect) {
    await connectDB();
  }

  await Promise.all([
    User.deleteMany(),
    Product.deleteMany(),
    Order.deleteMany(),
    Cart.deleteMany(),
  ]);

  await Product.insertMany(sampleProducts);

  for (const seedUser of seedUsers) {
    await User.create({
      name: seedUser.name,
      email: seedUser.email,
      password: seedUser.password,
      role: seedUser.role,
    });
  }

  console.log('Database seeded successfully.');
};

if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}

module.exports = seedDatabase;
