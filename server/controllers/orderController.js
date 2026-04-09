const db = require('../config/db');

exports.getAllOrders = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT o.*, c.first_name, c.last_name 
      FROM ORDERS o 
      JOIN CUSTOMERS c ON o.customer_id = c.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const [orderRows] = await db.query(`
      SELECT o.*, c.first_name, c.last_name, c.email 
      FROM ORDERS o 
      JOIN CUSTOMERS c ON o.customer_id = c.id 
      WHERE o.id = ?
    `, [req.params.id]);

    if (orderRows.length === 0) return res.status(404).json({ message: 'Order not found' });

    const [itemRows] = await db.query(`
      SELECT oi.*, p.name 
      FROM ORDER_ITEMS oi 
      JOIN PRODUCTS p ON oi.product_id = p.id 
      WHERE oi.order_id = ?
    `, [req.params.id]);

    const order = orderRows[0];
    order.items = itemRows;

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createOrder = async (req, res) => {
  const { customer_id, items } = req.body;
  const connection = await db.getConnection();
  await connection.beginTransaction();

  try {
    let total_amount = 0;
    // Calculate total and verify prices
    for (const item of items) {
      const [productRows] = await connection.query('SELECT price FROM PRODUCTS WHERE id = ?', [item.product_id]);
      if (productRows.length === 0) throw new Error(`Product ${item.product_id} not found`);
      item.unit_price = productRows[0].price;
      total_amount += item.unit_price * item.quantity;
    }

    const [orderResult] = await connection.query(
      'INSERT INTO ORDERS (customer_id, total_amount, status) VALUES (?, ?, ?)',
      [customer_id, total_amount, 'pending']
    );

    const order_id = orderResult.insertId;

    for (const item of items) {
      await connection.query(
        'INSERT INTO ORDER_ITEMS (order_id, product_id, quantity, unit_price_at_purchase) VALUES (?, ?, ?, ?)',
        [order_id, item.product_id, item.quantity, item.unit_price]
      );
    }

    await connection.commit();
    res.status(201).json({ id: order_id, message: 'Order created successfully' });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    connection.release();
  }
};

exports.updateOrder = async (req, res) => {
  const { status, total_amount } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE ORDERS SET status = ?, total_amount = ? WHERE id = ?',
      [status, total_amount, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM ORDERS WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
