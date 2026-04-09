const db = require('../config/db');

exports.getAllInventory = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT i.*, p.name as product_name 
      FROM INVENTORY i 
      JOIN PRODUCTS p ON i.product_id = p.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateInventory = async (req, res) => {
  const { quantity_available, warehouse_location } = req.body;
  try {
    await db.query(
      'UPDATE INVENTORY SET quantity_available = ?, warehouse_location = ? WHERE id = ?',
      [quantity_available, warehouse_location, req.params.id]
    );
    res.json({ message: 'Inventory updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
