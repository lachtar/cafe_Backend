const pool = require('../config/db');

exports.getAll = async (req, res) => {
  const result = await pool.query("SELECT * FROM categories");
  res.json(result.rows);
};

exports.create = async (req, res) => {
  const { name } = req.body;

  const result = await pool.query(
    "INSERT INTO categories(name) VALUES($1) RETURNING *",
    [name]
  );

  res.json(result.rows[0]);
};

exports.update = async (req, res) => {
  const { name } = req.body;

  const result = await pool.query(
    "UPDATE categories SET name=$1 WHERE id=$2 RETURNING *",
    [name, req.params.id]
  );

  res.json(result.rows[0]);
};

exports.delete = async (req, res) => {
  await pool.query("DELETE FROM categories WHERE id=$1", [
    req.params.id,
  ]);

  res.json({ message: "Deleted" });
};