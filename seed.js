const mongoose = require('mongoose');
const Category = require('./models/Category');
const User = require('./models/User');
const Listing = require('./models/Listing');
require('dotenv').config();

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digikart');
        console.log('Connected to MongoDB');

        // Clear existing data
        await Category.deleteMany({});
        await User.deleteMany({});
        await Listing.deleteMany({});
        console.log('Cleared existing data');

        // Create Categories
        const categories = [
            {
                name: 'Gaming Assets',
                slug: 'gaming-assets',
                description: 'Buy and sell gaming items, accounts, and virtual currency',
                icon: 'fas fa-gamepad',
                subcategories: [
                    { name: 'Game Accounts', slug: 'game-accounts', icon: 'fas fa-user' },
                    { name: 'In-Game Items', slug: 'in-game-items', icon: 'fas fa-sword' },
                    { name: 'Virtual Currency', slug: 'virtual-currency', icon: 'fas fa-coins' },
                    { name: 'Boosting Services', slug: 'boosting-services', icon: 'fas fa-arrow-up' }
                ]
            },
            {
                name: 'Digital Art',
                slug: 'digital-art',
                description: 'Commission or sell digital artwork and designs',
                icon: 'fas fa-paint-brush',
                subcategories: [
                    { name: 'Illustrations', slug: 'illustrations', icon: 'fas fa-image' },
                    { name: 'Logos & Branding', slug: 'logos-branding', icon: 'fas fa-trademark' },
                    { name: 'NFTs', slug: 'nfts', icon: 'fas fa-certificate' },
                    { name: 'Avatar Art', slug: 'avatar-art', icon: 'fas fa-user-circle' }
                ]
            },
            {
                name: 'Tech Services',
                slug: 'tech-services',
                description: 'Web development, app creation, and software solutions',
                icon: 'fas fa-code',
                subcategories: [
                    { name: 'Web Development', slug: 'web-development', icon: 'fas fa-globe' },
                    { name: 'Mobile Apps', slug: 'mobile-apps', icon: 'fas fa-mobile-alt' },
                    { name: 'Software Development', slug: 'software-development', icon: 'fas fa-laptop-code' },
                    { name: 'Database Services', slug: 'database-services', icon: 'fas fa-database' }
                ]
            },
            {
                name: 'Home Services',
                slug: 'home-services',
                description: 'Carpenters, electricians, plumbers, and more',
                icon: 'fas fa-home',
                subcategories: [
                    { name: 'Electrical Work', slug: 'electrical-work', icon: 'fas fa-bolt' },
                    { name: 'Plumbing', slug: 'plumbing', icon: 'fas fa-wrench' },
                    { name: 'Carpentry', slug: 'carpentry', icon: 'fas fa-hammer' },
                    { name: 'Cleaning Services', slug: 'cleaning-services', icon: 'fas fa-broom' }
                ]
            },
            {
                name: 'Tutoring',
                slug: 'tutoring',
                description: 'Academic and professional skill tutoring',
                icon: 'fas fa-chalkboard-teacher',
                subcategories: [
                    { name: 'Academic Subjects', slug: 'academic-subjects', icon: 'fas fa-book' },
                    { name: 'Programming', slug: 'programming', icon: 'fas fa-code' },
                    { name: 'Languages', slug: 'languages', icon: 'fas fa-language' },
                    { name: 'Music Lessons', slug: 'music-lessons', icon: 'fas fa-music' }
                ]
            },
            {
                name: 'Professional Services',
                slug: 'professional-services',
                description: 'Legal, accounting, consulting and business services',
                icon: 'fas fa-briefcase',
                subcategories: [
                    { name: 'Legal Services', slug: 'legal-services', icon: 'fas fa-gavel' },
                    { name: 'Accounting', slug: 'accounting', icon: 'fas fa-calculator' },
                    { name: 'Consulting', slug: 'consulting', icon: 'fas fa-handshake' },
                    { name: 'Marketing', slug: 'marketing', icon: 'fas fa-bullhorn' }
                ]
            }
        ];

        const createdCategories = await Category.insertMany(categories);
        console.log(`Created ${createdCategories.length} categories`);

        // Create Sample Users
        const users = [
            {
                username: 'gamerpro123',
                email: 'gamer@example.com',
                password: 'password123',
                role: 'seller',
                profile: {
                    firstName: 'Alex',
                    lastName: 'Gaming',
                    bio: 'Professional gamer and account seller with 5+ years experience',
                    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' }
                },
                seller: {
                    isVerified: true,
                    rating: 4.8,
                    totalSales: 150,
                    completedOrders: 145,
                    responseTime: 2,
                    specialties: ['MMORPG', 'FPS', 'Mobile Games']
                }
            },
            {
                username: 'digitalartist',
                email: 'artist@example.com',
                password: 'password123',
                role: 'seller',
                profile: {
                    firstName: 'Priya',
                    lastName: 'Sharma',
                    bio: 'Professional digital artist specializing in game art and illustrations',
                    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' }
                },
                seller: {
                    isVerified: true,
                    rating: 4.9,
                    totalSales: 89,
                    completedOrders: 87,
                    responseTime: 4,
                    specialties: ['Digital Art', 'Game Art', 'Character Design']
                }
            },
            {
                username: 'webdevexpert',
                email: 'developer@example.com',
                password: 'password123',
                role: 'seller',
                profile: {
                    firstName: 'Raj',
                    lastName: 'Patel',
                    bio: 'Full-stack developer with expertise in modern web technologies',
                    location: { city: 'Pune', state: 'Maharashtra', country: 'India' }
                },
                seller: {
                    isVerified: true,
                    rating: 4.7,
                    totalSales: 67,
                    completedOrders: 64,
                    responseTime: 6,
                    specialties: ['Web Development', 'React', 'Node.js', 'MongoDB']
                }
            }
        ];

        const createdUsers = await User.insertMany(users);
        console.log(`Created ${createdUsers.length} users`);

        // Create Sample Listings
        const gamingCategory = createdCategories.find(cat => cat.slug === 'gaming-assets');
        const artCategory = createdCategories.find(cat => cat.slug === 'digital-art');
        const techCategory = createdCategories.find(cat => cat.slug === 'tech-services');

        const listings = [
            // Gaming Listings
            {
                title: 'World of Warcraft Max Level Account',
                description: 'Fully leveled WoW account with rare mounts, achievements, and high-end gear. Perfect for end-game content.',
                category: gamingCategory._id,
                game: 'World of Warcraft',
                platform: 'PC',
                seller: createdUsers[0]._id,
                price: { amount: 15000, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=WoW+Account', isPrimary: true }],
                specifications: {
                    level: 80,
                    server: 'Stormrage',
                    items: ['Epic Mount', 'Legendary Weapon', 'Rare Achievements'],
                    rarity: 'legendary'
                },
                tags: ['WoW', 'Max Level', 'Rare', 'End Game'],
                badge: 'HOT',
                featured: true
            },
            {
                title: 'VALORANT Radiant Account',
                description: 'High-rank VALORANT account with exclusive skins and battle pass items.',
                category: gamingCategory._id,
                game: 'VALORANT',
                platform: 'PC',
                seller: createdUsers[0]._id,
                price: { amount: 8500, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=VALORANT+Account', isPrimary: true }],
                specifications: {
                    level: 150,
                    items: ['Phantom Skin', 'Vandal Skin', 'Knife Skin'],
                    rarity: 'epic'
                },
                tags: ['VALORANT', 'Radiant', 'Skins', 'High Rank'],
                badge: 'NEW'
            },
            {
                title: 'Mobile Legends Epic Account',
                description: 'Mobile Legends account with 50+ heroes and legendary skins.',
                category: gamingCategory._id,
                game: 'Mobile Legends',
                platform: 'Mobile',
                seller: createdUsers[0]._id,
                price: { amount: 3500, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=ML+Account', isPrimary: true }],
                specifications: {
                    level: 45,
                    items: ['50+ Heroes', 'Legendary Skins', 'Epic Rank'],
                    rarity: 'rare'
                },
                tags: ['Mobile Legends', 'Heroes', 'Skins', 'MOBA']
            },
            // Digital Art Listings
            {
                title: 'Custom Gaming Avatar Art',
                description: 'Professional custom avatar artwork for gamers. High-quality digital art delivered in multiple formats.',
                category: artCategory._id,
                seller: createdUsers[1]._id,
                price: { amount: 2500, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=Avatar+Art', isPrimary: true }],
                delivery: { type: 'manual', timeframe: '3-5 days' },
                tags: ['Avatar', 'Gaming', 'Custom Art', 'Digital'],
                featured: true
            },
            {
                title: 'Logo Design for Gaming Channels',
                description: 'Professional logo design for gaming YouTube channels and Twitch streamers.',
                category: artCategory._id,
                seller: createdUsers[1]._id,
                price: { amount: 4000, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=Logo+Design', isPrimary: true }],
                delivery: { type: 'manual', timeframe: '2-4 days' },
                tags: ['Logo', 'Gaming', 'YouTube', 'Twitch', 'Branding']
            },
            // Tech Services
            {
                title: 'Custom Gaming Website Development',
                description: 'Professional gaming website development with modern design and responsive layout.',
                category: techCategory._id,
                seller: createdUsers[2]._id,
                price: { amount: 25000, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=Website+Dev', isPrimary: true }],
                delivery: { type: 'manual', timeframe: '1-2 weeks' },
                tags: ['Website', 'Gaming', 'Development', 'Responsive'],
                badge: 'FEATURED'
            },
            {
                title: 'Discord Bot Development',
                description: 'Custom Discord bot development for gaming communities with moderation and fun features.',
                category: techCategory._id,
                seller: createdUsers[2]._id,
                price: { amount: 8000, currency: 'INR' },
                images: [{ url: 'https://via.placeholder.com/400x300?text=Discord+Bot', isPrimary: true }],
                delivery: { type: 'manual', timeframe: '3-7 days' },
                tags: ['Discord', 'Bot', 'Gaming', 'Community', 'Moderation']
            }
        ];

        const createdListings = await Listing.insertMany(listings);
        console.log(`Created ${createdListings.length} listings`);

        console.log('Database seeded successfully!');
        
        // Display summary
        console.log('\n=== SEED SUMMARY ===');
        console.log(`Categories: ${createdCategories.length}`);
        console.log(`Users: ${createdUsers.length}`);
        console.log(`Listings: ${createdListings.length}`);
        console.log('\nSample Users:');
        createdUsers.forEach(user => {
            console.log(`- ${user.username} (${user.email}) - Role: ${user.role}`);
        });

    } catch (error) {
        console.error('Seeding error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

// Run the seed function
seedDatabase();