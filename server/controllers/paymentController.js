const db = require('../config/db');

exports.getAllPayments = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM PAYMENTS');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  const { status } = req.body;
  try {
    await db.query('UPDATE PAYMENTS SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Payment status updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
