const db = require('../config/db');

exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, email, role FROM USERS');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  const { email, password_hash, role } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO USERS (email, password_hash, role) VALUES (?, ?, ?)',
      [email, password_hash, role || 'user']
    );
    res.status(201).json({ id: result.insertId, message: 'User created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await db.query('DELETE FROM USERS WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
