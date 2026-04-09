const db = require('./config/db');

async function seedOrders() {
    try {
        // 1. Get first 25 customers
        const [customers] = await db.query('SELECT id FROM CUSTOMERS ORDER BY id ASC LIMIT 25');
        
        // 2. Get some products
        const [products] = await db.query('SELECT id, price FROM PRODUCTS');

        if (customers.length === 0 || products.length === 0) {
            console.error('❌ Error: No customers or products found. Please seed them first.');
            process.exit(1);
        }

        console.log(`Starting to seed ${customers.length} orders...`);

        for (const customer of customers) {
            // Randomly select 1 to 3 products for this order
            const numItems = Math.floor(Math.random() * 3) + 1;
            let totalAmount = 0;
            const orderItems = [];

            for (let i = 0; i < numItems; i++) {
                const randomProduct = products[Math.floor(Math.random() * products.length)];
                const quantity = Math.floor(Math.random() * 5) + 1;
                const unitPrice = parseFloat(randomProduct.price);
                
                totalAmount += unitPrice * quantity;
                orderItems.push({
                    product_id: randomProduct.id,
                    quantity,
                    unit_price: unitPrice
                });
            }

            // Insert into ORDERS
            const [orderResult] = await db.query(
                'INSERT INTO ORDERS (customer_id, order_date, status, total_amount) VALUES (?, NOW(), ?, ?)',
                [customer.id, 'pending', totalAmount]
            );

            const orderId = orderResult.insertId;

            // Insert into ORDER_ITEMS
            for (const item of orderItems) {
                await db.query(
                    'INSERT INTO ORDER_ITEMS (order_id, product_id, quantity, unit_price_at_purchase) VALUES (?, ?, ?, ?)',
                    [orderId, item.product_id, item.quantity, item.unit_price]
                );
            }
        }

        console.log('✅ Successfully added 25 orders to the database!');
    } catch (err) {
        console.error('❌ Error seeding orders:', err.message);
    } finally {
        process.exit();
    }
}

seedOrders();
