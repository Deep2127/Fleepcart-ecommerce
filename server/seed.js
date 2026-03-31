const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://127.0.0.1:27017/fleepcart')
    .then(() => console.log('✅ Connected to MongoDB for Seeding'))
    .catch(err => console.log('❌ MongoDB Connection Error:', err));

function generateHistory(current, original) {
    const trendType = Math.floor(Math.random() * 3); 
    const addNoise = (value, intensity = 0.1) => {
        const noise = 1 + (Math.random() * intensity * 2 - intensity); 
        return Math.round(value * noise);
    };
    
    if (trendType === 0) {
        const startPrice = Math.round(current * 0.5); 
        return [ startPrice, addNoise(startPrice * 1.2, 0.05), addNoise(startPrice * 1.4, 0.05), addNoise(startPrice * 1.7, 0.05), addNoise(current * 0.9, 0.05), current ];
    } else if (trendType === 1) {
        const step = (original - current) / 5;
        return [ original, addNoise(original - step, 0.05), addNoise(original - step * 2, 0.05), addNoise(original - step * 3, 0.05), addNoise(original - step * 4, 0.05), current ];
    } else {
        return [ original, addNoise(original, 0.25), addNoise(current, 0.30), addNoise(original, 0.20), addNoise(current, 0.15), current ];
    }
}

const rawProducts = [
    // --- MOBILES ---
    { name: "Apple iPhone 15 (128 GB)", category: "Mobiles", price: 72999, originalPrice: 79900, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800&auto=format&fit=crop" },
    { name: "Samsung Galaxy S24 Ultra", category: "Mobiles", price: 129999, originalPrice: 134999, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop" },
    { name: "Google Pixel 8 Pro", category: "Mobiles", price: 98999, originalPrice: 106999, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800&auto=format&fit=crop" },
    { name: "OnePlus 12 5G", category: "Mobiles", price: 64999, originalPrice: 69999, image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?q=80&w=800&auto=format&fit=crop" },
    { name: "Nothing Phone (2)", category: "Mobiles", price: 39999, originalPrice: 44999, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop" },
    { name: "Motorola Edge 40 Neo", category: "Mobiles", price: 22999, originalPrice: 27999, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800&auto=format&fit=crop" },

    // --- ELECTRONICS ---
    { name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 26990, originalPrice: 34990, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop" },
    { name: "Apple iPad Air (5th Gen)", category: "Electronics", price: 54900, originalPrice: 59900, image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?q=80&w=800&auto=format&fit=crop" },
    { name: "MacBook Air M2", category: "Electronics", price: 104900, originalPrice: 114900, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop" },
    { name: "Samsung Odyssey G5 Monitor", category: "Electronics", price: 24500, originalPrice: 32000, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop" },
    { name: "Logitech G Pro X Superlight", category: "Electronics", price: 12495, originalPrice: 14500, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop" },
    { name: "Kindle Paperwhite (16 GB)", category: "Electronics", price: 13999, originalPrice: 14999, image: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?q=80&w=800&auto=format&fit=crop" },

    // --- FASHION ---
    { name: "Nike Air Max 270", category: "Fashion", price: 11995, originalPrice: 14995, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
    { name: "Levi's Men's Denim Jacket", category: "Fashion", price: 2199, originalPrice: 3499, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop" },
    { name: "Ray-Ban Aviator Classic", category: "Fashion", price: 8490, originalPrice: 10290, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop" },
    { name: "Casio G-Shock Matte Black", category: "Fashion", price: 6995, originalPrice: 8495, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop" },
    { name: "Puma Classic Tracksuit", category: "Fashion", price: 3499, originalPrice: 5999, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" },
    { name: "H&M Relaxed Fit T-Shirt", category: "Fashion", price: 1499, originalPrice: 2299, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" },

    // --- GROCERY ---
    { name: "Premium Organic Almonds (1kg)", category: "Grocery", price: 899, originalPrice: 1200, image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?q=80&w=800&auto=format&fit=crop" },
    { name: "Nescafé Gold Blend Coffee (100g)", category: "Grocery", price: 450, originalPrice: 550, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop" },
    { name: "Nutella Hazelnut Spread (750g)", category: "Grocery", price: 799, originalPrice: 950, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop" },
    { name: "Figaro Olive Oil (1L)", category: "Grocery", price: 999, originalPrice: 1499, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=800&auto=format&fit=crop" },
    { name: "Daawat Basmati Rice (5kg)", category: "Grocery", price: 650, originalPrice: 850, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop" },
    { name: "Lindt Excellence Dark Chocolate", category: "Grocery", price: 350, originalPrice: 400, image: "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?q=80&w=800&auto=format&fit=crop" },

    // --- HOME & FURNITURE ---
    { name: "Minimalist Wooden Coffee Table", category: "Home & Furniture", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=800&auto=format&fit=crop" },
    { name: "Ergonomic Office Chair", category: "Home & Furniture", price: 7499, originalPrice: 12000, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop" },
    { name: "XXL Bean Bag with Beans", category: "Home & Furniture", price: 1899, originalPrice: 3499, image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=800&auto=format&fit=crop" },
    { name: "Queen Size Orthopedic Mattress", category: "Home & Furniture", price: 12500, originalPrice: 18000, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop" },
    { name: "5-Tier Wooden Bookshelf", category: "Home & Furniture", price: 2999, originalPrice: 4500, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=800&auto=format&fit=crop" },
    { name: "Vintage LED Table Lamp", category: "Home & Furniture", price: 1299, originalPrice: 2499, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop" },

    // --- APPLIANCES (NEW Vacuum & Heater Images) ---
    { name: "Dyson V12 Vacuum Cleaner", category: "Appliances", price: 35000, originalPrice: 45000, image: "https://images.unsplash.com/photo-1527515637-ed052f6c0be4?q=80&w=800&auto=format&fit=crop" },
    { name: "Samsung 7kg Washing Machine", category: "Appliances", price: 18500, originalPrice: 22000, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop" },
    { name: "LG 260L Double Door Refrigerator", category: "Appliances", price: 25990, originalPrice: 31990, image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=800&auto=format&fit=crop" },
    { name: "Philips Essential Air Fryer", category: "Appliances", price: 6499, originalPrice: 9999, image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=800&auto=format&fit=crop" },
    { name: "Xiaomi Smart TV X Pro 50\"", category: "Appliances", price: 32999, originalPrice: 41999, image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=800&auto=format&fit=crop" },
    { name: "Bajaj 2000W Room Heater", category: "Appliances", price: 2499, originalPrice: 3499, image: "https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=800&auto=format&fit=crop" },

    // --- BEAUTY ---
    { name: "L'Oreal Paris Face Serum", category: "Beauty", price: 599, originalPrice: 899, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop" },
    { name: "MAC Retro Matte Lipstick", category: "Beauty", price: 1950, originalPrice: 2200, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop" },
    { name: "Cetaphil Gentle Skin Cleanser", category: "Beauty", price: 333, originalPrice: 385, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop" },
    { name: "Maybelline Sky High Mascara", category: "Beauty", price: 559, originalPrice: 799, image: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?q=80&w=800&auto=format&fit=crop" },
    { name: "The Ordinary Niacinamide 10%", category: "Beauty", price: 600, originalPrice: 650, image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop" },
    { name: "Nivea Nourishing Body Lotion", category: "Beauty", price: 299, originalPrice: 450, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop" },

    // --- TOYS (NEW Barbie & UNO Images) ---
    { name: "LEGO Star Wars Millennium Falcon", category: "Toys", price: 14500, originalPrice: 16999, image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?q=80&w=800&auto=format&fit=crop" },
    { name: "Hot Wheels 10-Car Pack", category: "Toys", price: 999, originalPrice: 1499, image: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?q=80&w=800&auto=format&fit=crop" },
    { name: "Barbie Dreamhouse Playset", category: "Toys", price: 8999, originalPrice: 12999, image: "https://images.unsplash.com/photo-1595942296065-b152ce4857be?q=80&w=800&auto=format&fit=crop" },
    { name: "Nerf Elite 2.0 Commander", category: "Toys", price: 1299, originalPrice: 1999, image: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=800&auto=format&fit=crop" },
    { name: "Rubik's Cube 3x3 Original", category: "Toys", price: 349, originalPrice: 599, image: "https://images.unsplash.com/photo-1591991564021-0662a8573199?q=80&w=800&auto=format&fit=crop" },
    { name: "UNO Classic Card Game", category: "Toys", price: 149, originalPrice: 199, image: "https://images.unsplash.com/photo-1533614917173-45dd4d642b58?q=80&w=800&auto=format&fit=crop" }
];

const finalProducts = rawProducts.map(product => {
    const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const priceHistory = generateHistory(product.price, product.originalPrice);
    
    const rating = parseFloat((Math.random() * (5.0 - 3.8) + 3.8).toFixed(1));
    const ratingCount = Math.floor(Math.random() * 8000) + 150; 
    const reviewCount = Math.floor(ratingCount * (Math.random() * 0.15 + 0.05)); 

    let description = "";
    if (product.category === "Mobiles") description = `Experience next-level performance with the ${product.name}. Featuring a stunning display, all-day battery life, and a pro-grade camera system to capture your best moments.`;
    else if (product.category === "Electronics") description = `Immerse yourself in premium quality with the ${product.name}. Built with advanced technology for seamless connectivity and unmatched reliability.`;
    else if (product.category === "Fashion") description = `Step out in style with the ${product.name}. Designed for ultimate comfort and durability, making it the perfect addition to your everyday wardrobe.`;
    else if (product.category === "Grocery") description = `Stock up on the finest quality ${product.name}. Carefully sourced and packed to ensure maximum freshness and taste for you and your family.`;
    else if (product.category === "Home & Furniture") description = `Upgrade your living space with the ${product.name}. Combining elegant design with premium materials for a perfect blend of form and function.`;
    else if (product.category === "Appliances") description = `Make daily chores a breeze with the ${product.name}. Engineered for high efficiency, energy savings, and long-lasting performance.`;
    else if (product.category === "Beauty") description = `Enhance your natural glow with the ${product.name}. Formulated with skin-loving ingredients to keep you looking fresh and radiant all day.`;
    else if (product.category === "Toys") description = `Spark joy and creativity with the ${product.name}. Made with child-safe materials, ensuring hours of fun and imaginative playtime.`;

    return { ...product, discountPercentage, priceHistory, description, rating, ratingCount, reviewCount };
});

async function seedDB() {
    try {
        await Product.deleteMany({}); 
        await Product.insertMany(finalProducts);
        console.log(`🎉 Database seeded! Replaced the last 4 stubborn images.`);
    } catch (error) {
        console.error("Error seeding database:", error);
    } finally {
        mongoose.connection.close();
    }
}

seedDB();