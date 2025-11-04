import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB connection...');
    console.log(`📍 Connecting to: ${process.env.MONGODB_URI || 'mongodb://localhost:27017/digikart'}`);
    
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/digikart'
    );
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📊 Host: ${conn.connection.host}`);
    console.log(`📁 Database: ${conn.connection.name}`);
    console.log(`🔌 Port: ${conn.connection.port}`);
    
    // List collections
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`\n📂 Collections (${collections.length}):`);
    collections.forEach(col => console.log(`   - ${col.name}`));
    
    // Get counts
    const User = conn.connection.collection('users');
    const Listing = conn.connection.collection('listings');
    const GamingItem = conn.connection.collection('gamingitems');
    const Category = conn.connection.collection('categories');
    
    const userCount = await User.countDocuments();
    const listingCount = await Listing.countDocuments();
    const gamingCount = await GamingItem.countDocuments();
    const categoryCount = await Category.countDocuments();
    
    console.log(`\n📈 Document Counts:`);
    console.log(`   Users: ${userCount}`);
    console.log(`   Listings: ${listingCount}`);
    console.log(`   Gaming Items: ${gamingCount}`);
    console.log(`   Categories: ${categoryCount}`);
    
    if (userCount === 0) {
      console.log(`\n💡 Tip: Run 'npm run seed' to populate the database with test data`);
    }
    
    await mongoose.connection.close();
    console.log('\n✅ Connection test completed successfully!');
    process.exit(0);
  } catch (error: any) {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error(`Error: ${error.message}`);
    
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure MongoDB is running:');
    console.log('   - Docker: docker run -d -p 27017:27017 --name digikart-mongo mongo:7');
    console.log('   - Local: net start MongoDB');
    console.log('   - Atlas: Check your connection string in .env');
    console.log('\n2. Check your MONGODB_URI in .env file');
    console.log('3. Verify MongoDB is accessible on port 27017');
    
    process.exit(1);
  }
};

testConnection();
