const { initDb } = require('./db');

const SACRAMENTALS_PRODUCTS = [
    { name: "Handcrafted Wood Rosary", price: 150, desc: "Durable, beautiful wooden beads for daily meditation.", img: "https://images.unsplash.com/photo-1594916383617-6d6343542ebc?w=600&fit=crop", category: "rosaries" },
    { name: "Crystal Rosary – Blue", price: 250, desc: "Sparkling crystal beads with a silver-plated crucifix.", img: "https://images.unsplash.com/photo-1584446549557-ca5e7baf3cc1?w=600&fit=crop", category: "rosaries" },
    { name: "Pearl Rosary – White", price: 200, desc: "Elegant pearl finish, perfect gift for First Communion.", img: "https://images.unsplash.com/photo-1609170846962-a8024f8e69d2?w=600&fit=crop", category: "rosaries" },
    { name: "Prayer Book & Bible Set", price: 1200, desc: "Comprehensive guide for morning and evening prayers.", img: "https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?w=600&fit=crop", category: "bibles" },
    { name: "Holy Bible – Leather Bound", price: 1800, desc: "Premium leather-bound Bible with gold-edge pages.", img: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&fit=crop", category: "bibles" },
    { name: "Children's Illustrated Bible", price: 650, desc: "Colorful stories that bring Scripture alive for young readers.", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&fit=crop", category: "bibles" },
    { name: "St. Benedict Medal", price: 300, desc: "Wearable protection and blessing.", img: "https://images.unsplash.com/photo-1627582531065-bcffbfbd65e5?w=600&fit=crop", category: "chains" },
    { name: "Miraculous Medal Chain", price: 350, desc: "Silver-plated chain featuring the Miraculous Medal of Our Lady.", img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&fit=crop", category: "chains" },
    { name: "Gold Cross Pendant Chain", price: 500, desc: "Elegant gold-tone cross pendant on a sturdy chain.", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&fit=crop", category: "chains" },
    { name: "Wall Crucifix", price: 700, desc: "Detailed resin and wood finish for your home altar.", img: "https://images.unsplash.com/photo-1574016024951-404323afba98?w=600&fit=crop", category: "crucifixes" },
    { name: "Standing Desk Crucifix", price: 450, desc: "Compact crucifix for office or bedside devotion.", img: "https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?w=600&fit=crop", category: "crucifixes" },
    { name: "Marian Statue (Our Lady)", price: 850, desc: "Delicate features painted with care.", img: "https://images.unsplash.com/photo-1582294157833-287515dbe3ba?w=600&fit=crop", category: "statues" },
    { name: "Sacred Heart of Jesus Statue", price: 950, desc: "Hand-painted, inspired by classic Catholic imagery.", img: "https://images.unsplash.com/photo-1577083552431-6e5ea573543e?w=600&fit=crop", category: "statues" },
    { name: "Beeswax Altar Candles", price: 450, desc: "Set of 2 pure beeswax candles, slow-burning.", img: "https://images.unsplash.com/photo-1528695027588-ac0fb8a9b2b0?w=600&fit=crop", category: "candles" },
    { name: "Scented Devotional Candles", price: 200, desc: "Lavender & frankincense blend to enhance prayer.", img: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600&fit=crop", category: "candles" },
    { name: "Holy Water Font", price: 380, desc: "Ceramic wall-mount font for home blessing.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&fit=crop", category: "candles" }
];

const TSHIRT_PRODUCTS = [
    { name: "CSA Polo Shirt", price: 650, desc: "Official CSA polo shirt — pure grey with a smart black collar. Premium fabric, comfortable fit. Show your community pride in style.", img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&fit=crop&q=80", sizes: ["S", "M", "L", "XL", "XXL"] }
];

const CHAIR_PRODUCTS = [
    { name: "White Event Chair", desc: "Elegant, sturdy, and classic for indoor or marquee events.", img: "https://images.unsplash.com/photo-1549615555-5dc63920dcbc?w=600&fit=crop", features: ["Padded Seat", "Stackable", "Pristine White Finish"] },
    { name: "Garden/Outdoor Chair", desc: "Durable, weather-resistant seating perfect for open-air functions.", img: "https://images.unsplash.com/photo-1560965380-48e02ea2ea1b?w=600&fit=crop", features: ["All-Weather Use", "Stable on Grass", "Rustic Appeal"] }
];

const INSTRUMENT_PRODUCTS = [
    { name: "Speakers and Microphones", desc: "Crystal clear vocal projection and deep bass for large spaces.", img: "https://images.unsplash.com/photo-1545128485-c400e7702796?w=600&fit=crop", features: ["High-power Speakers", "Wireless Microphones", "Clear Audio"] },
    { name: "Piano", desc: "Rich acoustics and beautiful melodies for any event.", img: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=600&fit=crop", features: ["Weighted Keys", "Includes Stand", "Professional Sound"] },
    { name: "Organ", desc: "Traditional, powerful sound for solemn mass settings.", img: "https://images.unsplash.com/photo-1541819665672-132d7ed161ec?w=600&fit=crop", features: ["Dual Manual", "Bass Pedals", "Authentic Church Reverb"] }
];

const MESSAGES = {
    sacramentals: ["Strengthen your faith with sacramentals.", "The sacraments are visible signs of God's invisible grace.", "The Rosary helps meditate on Jesus and Mary.", "Holy water reminds us of baptism and God's protection.", "Statues of saints inspire devotion."],
    chairs: ["Premium seating for every occasion.", "Our chairs are meticulously maintained and event-ready.", "Perfect for weddings, banquets, and church gatherings.", "Hiring chairs supports the CSA mission."],
    instruments: ["Elevate your worship with professional audio.", "Our instruments support choir and praise sessions.", "Experience clarity and harmony."],
    tshirts: ["Wear your faith proudly.", "High-quality CSA branded merchandise.", "Supporting the community with every purchase."],
    other: ["Discover new initiatives.", "CSA continues growing through community projects."]
};

async function seed() {
    const db = await initDb();

    // Clear existing
    await db.exec('DELETE FROM products');
    await db.exec('DELETE FROM config');

    // reset sqlite sequence if products exist
    try {
        await db.exec("UPDATE sqlite_sequence SET seq = 0 WHERE name = 'products'");
    } catch (e) { }

    console.log("Seeding products...");

    const insertProduct = await db.prepare('INSERT INTO products (name, price, desc, img, category, subcategory, features, sizes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');

    for (const p of SACRAMENTALS_PRODUCTS) {
        await insertProduct.run([p.name, p.price, p.desc, p.img, 'sacramentals', p.category, null, null]);
    }
    for (const p of TSHIRT_PRODUCTS) {
        await insertProduct.run([p.name, p.price, p.desc, p.img, 'tshirts', null, null, JSON.stringify(p.sizes)]);
    }
    for (const p of CHAIR_PRODUCTS) {
        await insertProduct.run([p.name, null, p.desc, p.img, 'chairs', null, JSON.stringify(p.features), null]);
    }
    for (const p of INSTRUMENT_PRODUCTS) {
        await insertProduct.run([p.name, null, p.desc, p.img, 'instruments', null, JSON.stringify(p.features), null]);
    }

    console.log("Seeding config...");
    const insertConfig = await db.prepare('INSERT INTO config (key, value) VALUES (?, ?)');
    await insertConfig.run(['MESSAGES', JSON.stringify(MESSAGES)]);

    console.log("Database seeded successfully!");
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
