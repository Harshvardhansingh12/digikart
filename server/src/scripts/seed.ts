import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Category from '../models/Category';
import Listing from '../models/Listing';
import GamingItem from '../models/GamingItem';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digikart');
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Listing.deleteMany({});
    await GamingItem.deleteMany({});
    console.log('Cleared existing data...');

    // Create users
    const users = await User.create([
      {
        name: 'John Seller',
        email: 'seller@digikart.com',
        password: 'password123',
        role: 'seller',
        verified: true,
      },
      {
        name: 'Jane Buyer',
        email: 'buyer@digikart.com',
        password: 'password123',
        role: 'buyer',
        verified: true,
      },
      {
        name: 'Pro Gamer',
        email: 'gamer@digikart.com',
        password: 'password123',
        role: 'gamer',
        verified: true,
      },
      {
        name: 'Admin User',
        email: 'admin@digikart.com',
        password: 'password123',
        role: 'admin',
        verified: true,
      },
    ]);
    console.log('Created users...');

    // Create categories
    const categories = await Category.create([
      {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Phones, laptops, tablets, and more',
        icon: '💻',
        subcategories: ['Phones', 'Laptops', 'Tablets', 'Cameras', 'Audio'],
        order: 1,
      },
      {
        name: 'Fashion',
        slug: 'fashion',
        description: 'Clothing, shoes, and accessories',
        icon: '👕',
        subcategories: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'],
        order: 2,
      },
      {
        name: 'Home & Garden',
        slug: 'home-garden',
        description: 'Furniture, decor, and garden supplies',
        icon: '🏠',
        subcategories: ['Furniture', 'Decor', 'Kitchen', 'Garden', 'Tools'],
        order: 3,
      },
      {
        name: 'Gaming',
        slug: 'gaming',
        description: 'Gaming accounts, items, and accessories',
        icon: '🎮',
        subcategories: ['Accounts', 'Skins', 'Currency', 'Items', 'Consoles'],
        order: 4,
      },
      {
        name: 'Books & Media',
        slug: 'books-media',
        description: 'Books, movies, music, and more',
        icon: '📚',
        subcategories: ['Books', 'Movies', 'Music', 'Games', 'Magazines'],
        order: 5,
      },
    ]);
    console.log('Created categories...');

    // Create sample listings
    const listings = await Listing.create([
      {
        title: 'iPhone 15 Pro Max - 256GB',
        description: 'Brand new iPhone 15 Pro Max in titanium blue. Unlocked, never used.',
        price: 1199,
        category: categories[0]._id,
        subcategory: 'Phones',
        images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500'],
        condition: 'new',
        seller: users[0]._id,
        stock: 3,
        tags: ['iphone', 'apple', 'smartphone', 'unlocked'],
        shipping: { available: true, cost: 15, methods: ['standard', 'express'] },
      },
      {
        title: 'MacBook Pro 16" M3 Max',
        description: 'Like-new MacBook Pro with M3 Max chip, 32GB RAM, 1TB SSD. Perfect for professionals.',
        price: 2499,
        category: categories[0]._id,
        subcategory: 'Laptops',
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'],
        condition: 'like-new',
        seller: users[0]._id,
        stock: 1,
        tags: ['macbook', 'apple', 'laptop', 'pro'],
        shipping: { available: true, cost: 25, methods: ['standard', 'express'] },
      },
      {
        title: 'Nike Air Jordan 1 Retro High',
        description: 'Classic Air Jordan 1 in Chicago colorway. Size 10, gently used.',
        price: 450,
        category: categories[1]._id,
        subcategory: 'Shoes',
        images: ['https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500'],
        condition: 'good',
        seller: users[0]._id,
        stock: 1,
        tags: ['nike', 'jordan', 'sneakers', 'basketball'],
        shipping: { available: true, cost: 10, methods: ['standard'] },
      },
      {
        title: 'Modern Velvet Sofa - 3 Seater',
        description: 'Comfortable velvet sofa in emerald green. Perfect condition, selling due to relocation.',
        price: 899,
        category: categories[2]._id,
        subcategory: 'Furniture',
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'],
        condition: 'like-new',
        seller: users[0]._id,
        stock: 1,
        tags: ['sofa', 'furniture', 'velvet', 'modern'],
        shipping: { available: false },
      },
    ]);
    console.log('Created listings...');

    // Create gaming items
    const gamingItems = await GamingItem.create([
      {
        title: 'Fortnite OG Account - Rare Skins',
        game: 'Fortnite',
        itemType: 'account',
        description: 'Season 1 account with Renegade Raider, Skull Trooper, and 150+ skins. Full access.',
        price: 1500,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'cross-platform',
        level: 420,
        specs: new Map([
          ['Total Skins', '150+'],
          ['Rare Skins', '25'],
          ['Total Wins', '1,250'],
          ['Account Age', 'Season 1'],
        ]),
        featured: true,
        tags: ['fortnite', 'og', 'rare', 'renegade-raider'],
      },
      {
        title: 'Valorant Radiant Account - NA',
        game: 'Valorant',
        itemType: 'account',
        description: 'Radiant rank account with exclusive skins. Peak rank Radiant 200 RR.',
        price: 2500,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'pc',
        region: 'NA',
        rank: 'Radiant',
        specs: new Map([
          ['Peak Rank', 'Radiant 200 RR'],
          ['Skins', '50+'],
          ['Agents', 'All Unlocked'],
        ]),
        featured: true,
        tags: ['valorant', 'radiant', 'high-rank', 'na'],
      },
      {
        title: 'CS:GO Karambit Fade Factory New',
        game: 'CS:GO',
        itemType: 'weapon',
        description: 'Karambit Fade Factory New with 95% fade. Float: 0.007. Extremely rare.',
        price: 5000,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'pc',
        specs: new Map([
          ['Float', '0.007'],
          ['Fade %', '95%'],
          ['Condition', 'Factory New'],
          ['Pattern', '412'],
        ]),
        featured: true,
        tags: ['csgo', 'karambit', 'fade', 'knife', 'factory-new'],
      },
      {
        title: 'League of Legends Unranked Account',
        game: 'League of Legends',
        itemType: 'account',
        description: 'Fresh level 30 account ready for ranked. Clean MMR, all champions unlocked.',
        price: 45,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'pc',
        region: 'EUW',
        level: 30,
        specs: new Map([
          ['Champions', '165/165'],
          ['Blue Essence', '50,000'],
          ['Skins', '0'],
        ]),
        tags: ['lol', 'league', 'unranked', 'fresh'],
      },
      {
        title: 'Minecraft Premium Account',
        game: 'Minecraft',
        itemType: 'account',
        description: 'Premium Minecraft Java Edition account. Name changeable.',
        price: 15,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'cross-platform',
        specs: new Map([
          ['Edition', 'Java'],
          ['Name Changes', 'Available'],
          ['Access', 'Full'],
        ]),
        tags: ['minecraft', 'java', 'premium'],
      },
      {
        title: 'Rocket League 10,000 Credits',
        game: 'Rocket League',
        itemType: 'currency',
        description: '10,000 Rocket League credits. Safe transfer, any platform.',
        price: 75,
        images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'],
        seller: users[2]._id,
        platform: 'cross-platform',
        specs: new Map([
          ['Amount', '10,000 Credits'],
          ['Transfer Method', 'Safe Trade'],
        ]),
        tags: ['rocket-league', 'credits', 'currency'],
      },
    ]);
    console.log('Created gaming items...');

    console.log('\n✅ Database seeded successfully!');
    console.log(`\n📊 Summary:
    - Users: ${users.length}
    - Categories: ${categories.length}
    - Listings: ${listings.length}
    - Gaming Items: ${gamingItems.length}
    `);

    console.log('\n👤 Test Accounts:');
    console.log('   Seller: seller@digikart.com / password123');
    console.log('   Buyer:  buyer@digikart.com / password123');
    console.log('   Gamer:  gamer@digikart.com / password123');
    console.log('   Admin:  admin@digikart.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
