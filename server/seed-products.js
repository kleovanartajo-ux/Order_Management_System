const db = require('./config/db');

const rawData = `Lucky Me Pancit Canton Original (80g) — ₱15
Nescafe Classic Coffee (50g) — ₱85
Bear Brand Powdered Milk (33g) — ₱15
San Miguel Purefoods Corned Beef (150g) — ₱42
Argentina Meat Loaf (150g) — ₱28
Century Tuna Flakes in Oil (155g) — ₱38
Mega Sardines in Tomato Sauce (155g) — ₱24
Del Monte Pineapple Juice (240ml) — ₱28
Coca-Cola Original (1.5L) — ₱75
Pepsi Cola (1.5L) — ₱70
Alaska Evaporated Milk (370ml) — ₱45
Alaska Condensed Milk (300ml) — ₱42
Magnolia Chicken Hotdog (250g) — ₱95
Purefoods Tender Juicy Hotdog (1kg) — ₱220
Gardenia Classic White Bread — ₱75
Pandesal (10 pcs, bakery) — ₱30
Jasmine Rice (1kg) — ₱55
Sinandomeng Rice (1kg) — ₱50
Palmolive Shampoo Sachet — ₱7
Safeguard Soap (135g) — ₱38
Colgate Toothpaste (100ml) — ₱65
Surf Powder Detergent (1kg) — ₱120
Downy Fabric Conditioner (180ml) — ₱45
Joy Dishwashing Liquid (200ml) — ₱55
UFC Banana Ketchup (320g) — ₱32
Datu Puti Soy Sauce (350ml) — ₱30
Datu Puti Vinegar (350ml) — ₱28
Silver Swan Soy Sauce (1L) — ₱75
Knorr Chicken Cube (10g x 6) — ₱35
Ajinomoto MSG (45g) — ₱18
Rebisco Crackers (200g) — ₱38
SkyFlakes Crackers (250g) — ₱42
Piattos Cheese (85g) — ₱38
Nova Multigrain Snacks (78g) — ₱35
Oishi Prawn Crackers — ₱20
Chippy Barbecue (110g) — ₱40
Milo Chocolate Drink (22g sachet) — ₱10
Tang Orange Juice Powder (19g) — ₱10
Kopiko 3-in-1 Coffee (10 sachets) — ₱95
Energen Oat Cereal Drink (10 sachets) — ₱85
Yakult Probiotic Drink (5 bottles) — ₱60
Selecta Ice Cream (1L) — ₱220
Magnolia Fresh Milk (1L) — ₱95
Eggs (1 dozen) — ₱90
Sugar (1kg) — ₱75
Cooking Oil (1L) — ₱120
Buttercup Margarine (225g) — ₱55
Eden Cheese (165g) — ₱65
Spam Classic (340g) — ₱210
Delimondo Corned Beef (380g) — ₱180`;

async function seed() {
    const lines = rawData.split('\n');
    const products = [];
    
    for (const line of lines) {
        const parts = line.split(' — ');
        const name = parts[0].trim();
        const priceStr = parts[1].replace('₱', '').trim();
        const price = parseFloat(priceStr);
        
        products.push([name, price]);
    }

    try {
        console.log(`Starting to seed ${products.length} products...`);
        for (const product of products) {
            await db.query(
                'INSERT IGNORE INTO PRODUCTS (name, price) VALUES (?, ?)',
                product
            );
        }
        console.log('✅ Successfully added products to the database!');
    } catch (err) {
        console.error('❌ Error seeding products:', err.message);
    } finally {
        process.exit();
    }
}

seed();
