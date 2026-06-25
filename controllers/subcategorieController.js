const pool = require('../config/db');

// 🔍 GET ALL
exports.getAll = async (req, res) => {
  const result = await pool.query(`
    SELECT s.*, c.name as category_name
    FROM subcategories s
    LEFT JOIN categories c ON s.category_id = c.id
    ORDER BY s.id DESC
  `);

  res.json(result.rows);
};

// ➕ CREATE
exports.create = async (req, res) => {
  const { name, category_id } = req.body;

  const result = await pool.query(
    `INSERT INTO subcategories(name, category_id)
     VALUES($1, $2)
     RETURNING *`,
    [name, category_id]
  );

  res.json(result.rows[0]);
};

// ✏️ UPDATE
exports.update = async (req, res) => {
  const { name, category_id } = req.body;

  const result = await pool.query(
    `UPDATE subcategories
     SET name=$1, category_id=$2
     WHERE id=$3
     RETURNING *`,
    [name, category_id, req.params.id]
  );

  res.json(result.rows[0]);
};

// ❌ DELETE
exports.delete = async (req, res) => {
  await pool.query(
    "DELETE FROM subcategories WHERE id=$1",
    [req.params.id]
  );

  res.json({ message: "Deleted" });
};