const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupEnv() {
  console.log('\n🚀 DigiKart Environment Setup\n');
  console.log('This script will help you set up your environment variables.\n');

  // Root .env
  const rootEnvPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(rootEnvPath)) {
    console.log('Creating root .env file...');
    const jwtSecret = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    const rootEnv = `# DigiKart Environment Configuration
# Generated on ${new Date().toISOString()}

# Server Configuration
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/digikart

# JWT Authentication
JWT_SECRET=${jwtSecret}

# Stripe Payment (Add your keys)
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here

# Cloudinary (Add your credentials)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Add your SMTP credentials)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your_app_password
`;
    fs.writeFileSync(rootEnvPath, rootEnv);
    console.log('✅ Root .env file created!\n');
  } else {
    console.log('⚠️  Root .env file already exists, skipping...\n');
  }

  // Client .env
  const clientEnvPath = path.join(__dirname, '..', 'client', '.env');
  if (!fs.existsSync(clientEnvPath)) {
    console.log('Creating client .env file...');
    const clientEnv = `# Client Environment Configuration
VITE_API_URL=http://localhost:5000/api
`;
    fs.writeFileSync(clientEnvPath, clientEnv);
    console.log('✅ Client .env file created!\n');
  } else {
    console.log('⚠️  Client .env file already exists, skipping...\n');
  }

  console.log('\n✅ Environment setup complete!');
  console.log('\n📝 Next steps:');
  console.log('1. Edit the .env files with your actual credentials');
  console.log('2. Run "npm run dev" to start development servers');
  console.log('3. Or run "npm run docker:up" to start with Docker\n');

  rl.close();
}

setupEnv().catch(console.error);
