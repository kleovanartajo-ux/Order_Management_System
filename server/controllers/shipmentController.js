const db = require('../config/db');

exports.getAllShipments = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM SHIPMENTS');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createShipment = async (req, res) => {
  const { order_id, tracking_number, carrier } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO SHIPMENTS (order_id, tracking_number, carrier, shipped_at) VALUES (?, ?, ?, NOW())',
      [order_id, tracking_number, carrier]
    );
    res.status(201).json({ id: result.insertId, message: 'Shipment created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
