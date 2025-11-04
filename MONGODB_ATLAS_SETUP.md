# 🚀 MongoDB Atlas Setup (5 Minutes)

## Why MongoDB Atlas?
- ✅ **Free forever** (512MB storage)
- ✅ **No installation** required
- ✅ **Works immediately**
- ✅ **Cloud-based** - access from anywhere
- ✅ **Automatic backups**

## Step-by-Step Setup

### 1. Create Account (2 minutes)

1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with:
   - Email, or
   - Google account, or
   - GitHub account
3. Click "Sign Up"

### 2. Create Free Cluster (3 minutes)

1. After login, click **"Build a Database"** or **"Create"**
2. Choose **"M0 FREE"** tier (should be pre-selected)
   - ✅ 512 MB Storage
   - ✅ Free Forever
3. Select your region (choose closest to you):
   - AWS / us-east-1 (US East)
   - Or any other region
4. Cluster Name: `DigiKart` (or leave default)
5. Click **"Create"**

Wait 3-5 minutes for cluster to be created...

### 3. Create Database User

You'll see a "Security Quickstart" screen:

1. **Username**: `digikart_user` (or any name you like)
2. **Password**: Click "Autogenerate Secure Password" 
   - ⚠️ **COPY THIS PASSWORD!** You'll need it!
3. Click **"Create User"**

### 4. Allow Network Access

1. Choose: **"My Local Environment"**
2. Click **"Add My Current IP Address"**
   - Or click **"Allow Access from Anywhere"** (0.0.0.0/0) for development
3. Click **"Finish and Close"**

### 5. Get Connection String

1. Click **"Connect"** button on your cluster
2. Choose **"Drivers"**
3. Select:
   - Driver: **Node.js**
   - Version: **5.5 or later**
4. Copy the connection string:
   ```
   mongodb+srv://digikart_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Update Your .env File

1. Open `server/.env` file
2. Replace the password in the connection string
3. Update the line:
   ```env
   MONGODB_URI=mongodb+srv://digikart_user:YOUR_ACTUAL_PASSWORD@cluster0.xxxxx.mongodb.net/digikart?retryWrites=true&w=majority
   ```

**Important:** 
- Replace `<password>` with your actual password
- Add `/digikart` before the `?` to specify database name

**Example:**
```env
MONGODB_URI=mongodb+srv://digikart_user:MySecure123Pass@cluster0.abc123.mongodb.net/digikart?retryWrites=true&w=majority
```

## ✅ Test Your Connection

```powershell
cd server
npm run test-db
```

You should see:
```
✅ MongoDB Connected Successfully!
📊 Host: cluster0.xxxxx.mongodb.net
📁 Database: digikart
```

## 🌱 Seed Your Database

```powershell
cd server
npm run seed
```

This creates:
- 4 test users
- 5 categories  
- 4 sample listings
- 6 gaming items

## 🎉 You're Done!

Now run your app:
```powershell
# From root directory
npm run dev
```

Open: **http://localhost:3000**

## 🔍 View Your Data

1. Go back to MongoDB Atlas
2. Click **"Browse Collections"**
3. See your data:
   - users
   - listings
   - gamingitems
   - categories

## 💡 Tips

**If connection fails:**
1. Check password is correct (no spaces, special chars might need encoding)
2. Make sure IP address is whitelisted
3. Verify connection string has `/digikart` before `?`

**Special characters in password?**
If your password has special characters like `@`, `#`, `&`, etc., you need to URL encode them:
- `@` → `%40`
- `#` → `%23`
- `&` → `%26`

Or regenerate a password without special characters.

## 🆘 Need Help?

Run the test command to see detailed error messages:
```powershell
cd server
npm run test-db
```

Common issues:
- **Authentication failed**: Wrong password
- **Network error**: IP not whitelisted
- **Connection timeout**: Check internet connection

## 📚 Next Steps

Once connected and seeded:
1. Start the app: `npm run dev`
2. Test login with: `buyer@digikart.com` / `password123`
3. Browse gaming items
4. Create new listings
5. Explore the API

**That's it! Your database is in the cloud!** ☁️
