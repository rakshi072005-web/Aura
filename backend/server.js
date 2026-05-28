import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

// Import Schemas & Seed data
import User from './models/User.js';
import Product from './models/Product.js';

// Import Route definitions
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Setup paths for ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Main API routes
app.use('/api/users', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Root greeting & status check
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    message: 'Aura Premium E-Commerce API is fully operational',
    timestamp: new Date()
  });
});

// Serve frontend assets in production or fallback
app.get('/', (req, res) => {
  res.send('Aura E-Commerce Backend Server is Running...');
});

// Database Seed Logic
const seedDatabase = async (adminId) => {
  const productsExist = await Product.countDocuments();
  if (productsExist === 0) {
    console.log('Seeding initial products into database...');
    const sampleProducts = [
      {
        user: adminId,
        name: 'Aura SoundScape Pro Headphones',
        image: '/assets/premium_headphones.png',
        description: 'Experience pure audio luxury with active hybrid noise cancellation, 40-hour high-fidelity battery life, plush custom memory foam cups, and rich bronze hardware details.',
        category: 'Audio',
        price: 299.99,
        stock: 15,
        rating: 4.8,
        numReviews: 2,
        reviews: [
          {
            name: 'Emily Davis',
            rating: 5,
            comment: 'Absolutely stunning design and crystal-clear sound. Best headphones I have ever owned.',
            user: adminId
          },
          {
            name: 'Michael Miller',
            rating: 4.6,
            comment: 'Super comfortable for long hours. The design is gorgeous, though Bluetooth range could be a bit better.',
            user: adminId
          }
        ]
      },
      {
        user: adminId,
        name: 'Aura Horizon AMOLED Smartwatch',
        image: '/assets/premium_smartwatch.png',
        description: 'Modern circular smartwatch engineered with a crystal-clear AMOLED display, real-time advanced cardiovascular metrics, bespoke designer watch faces, and week-long battery lifespan.',
        category: 'Wearables',
        price: 199.99,
        stock: 8,
        rating: 4.5,
        numReviews: 1,
        reviews: [
          {
            name: 'Sarah Connor',
            rating: 4.5,
            comment: 'Very sleek. The battery actually lasts a full week and the screen brightness is excellent.',
            user: adminId
          }
        ]
      },
      {
        user: adminId,
        name: 'Aura ClickModern Mechanical Keyboard',
        image: '/assets/premium_keyboard.png',
        description: 'Tenkeyless aesthetic mechanical keyboard loaded with hot-swappable linear switches, retro-modern sage green keycaps, custom dampening foam, and a gorgeous amber glow backdrop.',
        category: 'Accessories',
        price: 149.99,
        stock: 12,
        rating: 4.9,
        numReviews: 1,
        reviews: [
          {
            name: 'Lucas Graham',
            rating: 5,
            comment: 'The clicking is incredibly satisfying. The sage keycaps fit my desktop setup perfectly!',
            user: adminId
          }
        ]
      },
      {
        user: adminId,
        name: 'Aura Nova Neon Bluetooth Speaker',
        image: '/assets/premium_speaker.png',
        description: 'Futuristic wireless portable speaker providing 360-degree deep acoustic projection, vibrant custom LED neon rings that sync to your music, and IPX7 rugged waterproof protection.',
        category: 'Audio',
        price: 89.99,
        stock: 20,
        rating: 4.2,
        numReviews: 0
      },
      {
        user: adminId,
        name: 'Aura SpineAlign Ergonomic Chair',
        image: '/assets/premium_chair.png',
        description: 'Luxury office desk chair crafted for ultimate productivity. Features fully adjustable lumbar alignment, breathable premium mesh, smooth gliding casters, and elegant matte-black frame.',
        category: 'Furniture',
        price: 449.99,
        stock: 5,
        rating: 4.7,
        numReviews: 1,
        reviews: [
          {
            name: 'Jordan Belfort',
            rating: 5,
            comment: 'My lower back pain disappeared after a week. Absolutely worth the investment.',
            user: adminId
          }
        ]
      },
      {
        user: adminId,
        name: 'Aura StudioStream Creator Microphone',
        image: '/assets/premium_microphone.png',
        description: 'Professional condenser USB microphone designed for creators. Features multiple polar patterns, an integrated custom pop filter, and a premium solid metal stand.',
        category: 'Audio',
        price: 129.99,
        stock: 10,
        rating: 4.6,
        numReviews: 0
      }
    ];

    await Product.insertMany(sampleProducts);
    console.log('Sample products seeded successfully!');
  }
};

const createDemoAccounts = async () => {
  const userCount = await User.countDocuments();
  let adminUser;
  if (userCount === 0) {
    console.log('No accounts found. Seeding default demo accounts...');
    
    // Create Default Admin User
    adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@aura.com',
      password: 'password123',
      isAdmin: true
    });

    // Create Default Normal User
    await User.create({
      name: 'John Doe',
      email: 'john@aura.com',
      password: 'password123',
      isAdmin: false
    });

    console.log('\n======================================================');
    console.log('DEMO ACCOUNTS SEEDED:');
    console.log('  1. ADMIN ACCOUNT:');
    console.log('     Email:    admin@aura.com');
    console.log('     Password: password123');
    console.log('  2. CUSTOMER ACCOUNT:');
    console.log('     Email:    john@aura.com');
    console.log('     Password: password123');
    console.log('======================================================\n');
  } else {
    adminUser = await User.findOne({ isAdmin: true });
  }
  return adminUser;
};

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aura-ecommerce';

console.log('Connecting to MongoDB...');
mongoose
  .connect(MONGODB_URI, { serverSelectionTimeoutMS: 2000 })
  .then(async () => {
    console.log('MongoDB connection established successfully!');
    
    // Seed database if empty
    const admin = await createDemoAccounts();
    if (admin) {
      await seedDatabase(admin._id);
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('\n❌ DATABASE CONNECTION ERROR:');
    console.error(error.message);
    console.log('\n💡 TROUBLESHOOTING HELP:');
    console.log('  1. Make sure your local MongoDB service is running (e.g., Run "mongod" in a terminal).');
    console.log('  2. Check that the connection string in backend/.env is correct.');
    console.log('  3. If you want to use MongoDB Atlas, paste your MongoDB Atlas Connection URI in backend/.env.\n');
    
    // We will start the server anyway so the frontend can check the status and handle it gracefully
    app.listen(PORT, () => {
      console.log(`\n⚠️ Server started in OFFLINE mode on port ${PORT} (Database unavailable)`);
      console.log(`You can still navigate the frontend, but data queries will fallback to static emulation.\n`);
    });
  });
