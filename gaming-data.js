const gamingItems = [
    // Steam Items
    {
        id: 'gaming_1',
        name: 'AK-47 Redline (Field-Tested)',
        game: 'Steam',
        category: 'Weapon',
        description: 'Counter-Strike: Global Offensive AK-47 skin with Redline design. Field-Tested condition with minimal wear.',
        price: 2500,
        originalPrice: 3200,
        images: [
            { url: 'https://community.akamai.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyUN68lzj-zN_Ju8j1e1-UdsZGHyd4_Bd1RvNQ7T_lm9wL270Z_ttZXPwSRh6CEk4n7fzgv330_9OOhqHw', alt: 'AK-47 Redline' }
        ],
        gameSpecificData: {
            server: 'Global',
            rarity: 'Rare',
            condition: 'Good'
        },
        seller: '67123456789abcdef0123456',
        featured: true,
        tags: ['csgo', 'ak47', 'redline', 'weapon'],
        views: 156
    },
    {
        id: 'gaming_2',
        name: 'Dota 2 Immortal Treasure III',
        game: 'Steam',
        category: 'Item',
        description: 'Rare Immortal Treasure containing exclusive cosmetic items for Dota 2 heroes.',
        price: 450,
        images: [
            { url: 'https://cdn.akamai.steamstatic.com/apps/dota2/images/international2023/immortal_treasure_3_large.jpg', alt: 'Immortal Treasure' }
        ],
        gameSpecificData: {
            rarity: 'Epic',
            condition: 'New'
        },
        seller: '67123456789abcdef0123457',
        tags: ['dota2', 'immortal', 'treasure', 'cosmetic'],
        views: 89
    },

    // MMORPG Items
    {
        id: 'gaming_3',
        name: 'World of Warcraft Max Level Account',
        game: 'MMORPG',
        category: 'Account',
        description: 'Level 80 Hunter with rare mounts, achievements, and high-end gear. Server: Stormrage (US).',
        price: 15000,
        images: [
            { url: 'https://worldofwarcraft.blizzard.com/static/images/community/lfg/lfg-bg-full.jpg', alt: 'WoW Account' }
        ],
        gameSpecificData: {
            server: 'Stormrage (US)',
            level: 80,
            rarity: 'Legendary',
            accountDetails: {
                username: 'WarriorKing***',
                level: 80,
                achievements: ['Cutting Edge', 'Ahead of the Curve', 'Gladiator'],
                playtime: '2000+ hours'
            }
        },
        seller: '67123456789abcdef0123458',
        featured: true,
        tags: ['wow', 'account', 'max-level', 'hunter'],
        views: 234
    },
    {
        id: 'gaming_4',
        name: 'Final Fantasy XIV Gil (10 Million)',
        game: 'MMORPG',
        category: 'Currency',
        description: '10 Million Gil for Final Fantasy XIV. Safe delivery via mail system.',
        price: 1200,
        images: [
            { url: 'https://assets.rpgsite.net/images/images/000/095/803/original/FFXIV_61_PUB_Benchmark_Screen_04.jpg', alt: 'FFXIV Gil' }
        ],
        gameSpecificData: {
            server: 'Gilgamesh',
            rarity: 'Common',
            condition: 'New'
        },
        seller: '67123456789abcdef0123459',
        tags: ['ffxiv', 'gil', 'currency', 'gold'],
        views: 167
    },

    // Mobile Games
    {
        id: 'gaming_5',
        name: 'PUBG Mobile UC (8100 + 2030 Bonus)',
        game: 'Mobile Games',
        category: 'Currency',
        description: 'PUBG Mobile Unknown Cash with bonus UC. Perfect for battle passes and cosmetics.',
        price: 5500,
        originalPrice: 6000,
        images: [
            { url: 'https://cdn1.dotesports.com/wp-content/uploads/2019/05/14093815/pubg-mobile-uc.jpg', alt: 'PUBG UC' }
        ],
        gameSpecificData: {
            rarity: 'Common',
            condition: 'New'
        },
        seller: '67123456789abcdef0123460',
        featured: true,
        tags: ['pubg', 'mobile', 'uc', 'currency'],
        views: 298
    },
    {
        id: 'gaming_6',
        name: 'Clash of Clans Max TH15 Account',
        game: 'Mobile Games',
        category: 'Account',
        description: 'Maxed Town Hall 15 account with all heroes maxed, strong war base, and crystal league.',
        price: 8500,
        images: [
            { url: 'https://clashofclans.com/uploaded-images/TownHall15_1920x1080.jpg', alt: 'CoC Account' }
        ],
        gameSpecificData: {
            level: 15,
            rarity: 'Legendary',
            accountDetails: {
                level: 250,
                achievements: ['Master Builder', 'War Hero', 'Gold Grab'],
                playtime: '5+ years'
            }
        },
        seller: '67123456789abcdef0123461',
        tags: ['coc', 'clash', 'th15', 'maxed'],
        views: 445
    },

    // Console Games
    {
        id: 'gaming_7',
        name: 'FIFA 24 Ultimate Team Coins (1M)',
        game: 'Console Games',
        category: 'Currency',
        description: '1 Million FIFA 24 Ultimate Team coins for PS5/Xbox Series X. Safe transfer method.',
        price: 3200,
        images: [
            { url: 'https://media.contentapi.ea.com/content/dam/ea/fifa/fifa-24/common/fut-24-hero-image-16x9.jpg.adapt.crop16x9.1920w.jpg', alt: 'FIFA Coins' }
        ],
        gameSpecificData: {
            server: 'PS5/Xbox',
            rarity: 'Common',
            condition: 'New'
        },
        seller: '67123456789abcdef0123462',
        tags: ['fifa', 'ut', 'coins', 'console'],
        views: 189
    },
    {
        id: 'gaming_8',
        name: 'GTA Online Shark Card (Megalodon)',
        game: 'Console Games',
        category: 'Currency',
        description: 'GTA Online Megalodon Shark Card worth $8,000,000 in-game currency.',
        price: 4500,
        originalPrice: 5200,
        images: [
            { url: 'https://media.rockstargames.com/rockstargames-newsite/img/global/games/fob/1280/gta-online.jpg', alt: 'GTA Shark Card' }
        ],
        gameSpecificData: {
            rarity: 'Uncommon',
            condition: 'New'
        },
        seller: '67123456789abcdef0123463',
        tags: ['gta', 'online', 'shark-card', 'money'],
        views: 267
    },

    // Rare Items
    {
        id: 'gaming_9',
        name: 'Rocket League Alpha Boost',
        game: 'Steam',
        category: 'Rare Items',
        description: 'Extremely rare Alpha Boost from Rocket League alpha testing. One of the rarest items in the game.',
        price: 125000,
        images: [
            { url: 'https://rocket-league.com/content/media/items/avatar/220px/alpha_reward/alpha_reward.png', alt: 'Alpha Boost' }
        ],
        gameSpecificData: {
            rarity: 'Mythic',
            condition: 'Like New'
        },
        seller: '67123456789abcdef0123464',
        featured: true,
        tags: ['rocket-league', 'alpha', 'boost', 'rare'],
        views: 1247
    },
    {
        id: 'gaming_10',
        name: 'Fortnite Renegade Raider Skin Account',
        game: 'Console Games',
        category: 'Account',
        description: 'OG Fortnite account with rare Renegade Raider skin and other Season 1 items.',
        price: 18500,
        images: [
            { url: 'https://progameguides.com/wp-content/uploads/2019/07/fortnite-outfit-renegade-raider.jpg', alt: 'Renegade Raider' }
        ],
        gameSpecificData: {
            level: 100,
            rarity: 'Mythic',
            accountDetails: {
                level: 500,
                achievements: ['Season 1 Player', 'Victory Royale x100'],
                playtime: '1000+ hours'
            }
        },
        seller: '67123456789abcdef0123465',
        featured: true,
        tags: ['fortnite', 'renegade-raider', 'og', 'season1'],
        views: 678
    }
];

// Sample gaming transactions
const gamingTransactions = [
    {
        transactionId: 'GT1730821234ABC',
        buyer: '67123456789abcdef0123470',
        seller: '67123456789abcdef0123456',
        item: 'gaming_1',
        amount: 2500,
        status: 'Completed',
        paymentMethod: 'Razorpay',
        deliveryMethod: 'Steam Gift',
        deliveryDetails: {
            steamId: 'steam_user_123',
            specialInstructions: 'Trade during evening hours'
        },
        ratings: {
            buyerRating: 5,
            sellerRating: 5,
            buyerReview: 'Great seller, fast delivery!',
            sellerReview: 'Smooth transaction, recommended buyer!'
        },
        completedAt: new Date('2024-11-01')
    },
    {
        transactionId: 'GT1730821235DEF',
        buyer: '67123456789abcdef0123471',
        seller: '67123456789abcdef0123458',
        item: 'gaming_3',
        amount: 15000,
        status: 'Processing',
        paymentMethod: 'UPI',
        deliveryMethod: 'Account Transfer',
        deliveryDetails: {
            gameAccount: 'wow_account_details',
            server: 'Stormrage (US)',
            specialInstructions: 'Change password after transfer'
        }
    }
];

// Gaming categories with stats
const gamingCategories = [
    {
        name: 'Steam Items',
        icon: 'fab fa-steam',
        description: 'CS:GO skins, Dota 2 items, TF2 hats and more',
        itemCount: 15420,
        averagePrice: 850,
        popularItems: ['CS:GO Skins', 'Dota 2 Immortals', 'TF2 Unusuals']
    },
    {
        name: 'MMORPG',
        icon: 'fas fa-ghost',
        description: 'WoW accounts, FFXIV gil, ESO gold and characters',
        itemCount: 8930,
        averagePrice: 2300,
        popularItems: ['WoW Accounts', 'FFXIV Gil', 'ESO Gold']
    },
    {
        name: 'Mobile Games',
        icon: 'fas fa-mobile-alt',
        description: 'PUBG UC, CoC accounts, mobile game currency',
        itemCount: 22150,
        averagePrice: 450,
        popularItems: ['PUBG Mobile UC', 'CoC Accounts', 'Free Fire Diamonds']
    },
    {
        name: 'Console Games',
        icon: 'fas fa-gamepad',
        description: 'FIFA coins, GTA money, Fortnite accounts',
        itemCount: 12680,
        averagePrice: 1200,
        popularItems: ['FIFA UT Coins', 'GTA Online Money', 'Fortnite Accounts']
    },
    {
        name: 'Game Currency',
        icon: 'fab fa-bitcoin',
        description: 'In-game currencies for all major games',
        itemCount: 18750,
        averagePrice: 320,
        popularItems: ['V-Bucks', 'Robux', 'Riot Points']
    },
    {
        name: 'Rare Items',
        icon: 'fas fa-gem',
        description: 'Legendary skins, alpha items, discontinued content',
        itemCount: 3420,
        averagePrice: 15600,
        popularItems: ['Alpha Items', 'Discontinued Skins', 'Mythic Weapons']
    }
];

module.exports = {
    gamingItems,
    gamingTransactions,
    gamingCategories
};