// Sample products data for DigiKart
const sampleProducts = [
    {
        id: 1,
        title: "Premium Gaming PC Setup",
        description: "High-end gaming PC with RTX 4080, Intel i7-13700K, 32GB RAM",
        price: 125000,
        category: "gaming-pc",
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400",
        seller: "TechGuru Store",
        rating: 4.8,
        reviews: 45,
        specifications: {
            processor: "Intel Core i7-13700K",
            graphics: "NVIDIA RTX 4080",
            ram: "32GB DDR5",
            storage: "1TB NVMe SSD"
        },
        tags: ["gaming", "high-performance", "rtx", "intel"]
    },
    {
        id: 2,
        title: "Professional Logo Design Package",
        description: "Complete branding package with logo, business cards, and style guide",
        price: 8500,
        category: "design",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
        seller: "Creative Design Studio",
        rating: 4.9,
        reviews: 128,
        specifications: {
            formats: "AI, PNG, SVG, PDF",
            revisions: "Unlimited",
            delivery: "3-5 days",
            includes: "Logo + Business Cards + Style Guide"
        },
        tags: ["design", "logo", "branding", "professional"]
    },
    {
        id: 3,
        title: "React.js Web Development Course",
        description: "Complete React.js course with projects and certification",
        price: 4500,
        category: "education",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
        seller: "CodeMaster Academy",
        rating: 4.7,
        reviews: 89,
        specifications: {
            duration: "40 hours",
            projects: "5 real-world projects",
            certificate: "Yes",
            support: "1 year access"
        },
        tags: ["react", "javascript", "web-development", "course"]
    },
    {
        id: 4,
        title: "Gaming Mechanical Keyboard",
        description: "RGB backlit mechanical keyboard with Cherry MX switches",
        price: 6500,
        category: "gaming-accessories",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
        seller: "Gaming Gear Pro",
        rating: 4.6,
        reviews: 234,
        specifications: {
            switches: "Cherry MX Blue",
            backlight: "RGB",
            connectivity: "USB-C",
            warranty: "2 years"
        },
        tags: ["gaming", "keyboard", "mechanical", "rgb"]
    },
    {
        id: 5,
        title: "Mobile App Development Service",
        description: "Custom iOS and Android app development with modern UI/UX",
        price: 35000,
        category: "development",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
        seller: "AppCraft Solutions",
        rating: 4.8,
        reviews: 67,
        specifications: {
            platforms: "iOS + Android",
            timeline: "6-8 weeks",
            support: "6 months free",
            includes: "UI/UX + Development + Testing"
        },
        tags: ["mobile", "app", "ios", "android"]
    },
    {
        id: 6,
        title: "Digital Marketing Campaign",
        description: "Complete social media marketing strategy and execution",
        price: 15000,
        category: "marketing",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
        seller: "Digital Growth Hub",
        rating: 4.7,
        reviews: 156,
        specifications: {
            platforms: "Facebook, Instagram, LinkedIn",
            duration: "3 months",
            reporting: "Weekly reports",
            includes: "Content + Ads + Analytics"
        },
        tags: ["marketing", "social-media", "advertising", "growth"]
    },
    {
        id: 7,
        title: "Gaming Chair Pro Max",
        description: "Ergonomic gaming chair with lumbar support and RGB lighting",
        price: 18500,
        category: "gaming-accessories",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
        seller: "ComfortZone Gaming",
        rating: 4.5,
        reviews: 178,
        specifications: {
            material: "Premium PU Leather",
            features: "RGB lighting, 4D armrests",
            weight: "Up to 150kg",
            warranty: "3 years"
        },
        tags: ["gaming", "chair", "ergonomic", "rgb"]
    },
    {
        id: 8,
        title: "WordPress Website Package",
        description: "Professional WordPress website with hosting and maintenance",
        price: 12000,
        category: "web-development",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400",
        seller: "WebCraft Studio",
        rating: 4.6,
        reviews: 92,
        specifications: {
            pages: "Up to 10 pages",
            hosting: "1 year included",
            maintenance: "3 months free",
            responsive: "Mobile optimized"
        },
        tags: ["wordpress", "website", "responsive", "hosting"]
    },
    {
        id: 9,
        title: "Gaming Headset Elite",
        description: "7.1 surround sound gaming headset with noise cancellation",
        price: 8500,
        category: "gaming-accessories",
        image: "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=400",
        seller: "AudioTech Gaming",
        rating: 4.4,
        reviews: 267,
        specifications: {
            sound: "7.1 Surround Sound",
            microphone: "Noise-cancelling",
            connectivity: "USB + 3.5mm",
            battery: "20 hours wireless"
        },
        tags: ["gaming", "headset", "audio", "wireless"]
    },
    {
        id: 10,
        title: "Video Editing Service",
        description: "Professional video editing for YouTube, social media, and marketing",
        price: 3500,
        category: "video-production",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400",
        seller: "VideoMaster Pro",
        rating: 4.8,
        reviews: 134,
        specifications: {
            length: "Up to 10 minutes",
            quality: "4K editing",
            delivery: "2-3 days",
            includes: "Color grading + Audio sync"
        },
        tags: ["video", "editing", "youtube", "social-media"]
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = sampleProducts;
}