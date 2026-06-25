const pool = require("../config/db");

//
// 📥 GET ALL PRODUCTS (with category + subcategory)
//
exports.getAll = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        c.name AS category_name,
        s.name AS subcategory_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN subcategories s ON p.subcategory_id = s.id
      ORDER BY p.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// 📥 GET ONE PRODUCT
//
exports.getOne = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT 
        p.*,
        c.name AS category_name,
        s.name AS subcategory_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN subcategories s ON p.subcategory_id = s.id
      WHERE p.id = $1
      `,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// ➕ CREATE PRODUCT
//
exports.create = async (req, res) => {
  try {
    const { name, price, category_id, subcategory_id, image } = req.body;

    const result = await pool.query(
      `
      INSERT INTO products (name, price, category_id, subcategory_id, image)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [name, price, category_id, subcategory_id, image]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// ✏️ UPDATE PRODUCT
//
exports.update = async (req, res) => {
  try {
    const { name, price, category_id, subcategory_id, image } = req.body;

    const result = await pool.query(
      `
      UPDATE products
      SET 
        name = $1,
        price = $2,
        category_id = $3,
        subcategory_id = $4,
        image = $5
      WHERE id = $6
      RETURNING *
      `,
      [name, price, category_id, subcategory_id, image, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// ❌ DELETE PRODUCT
//
exports.delete = async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//
// 📥 GET PRODUCTS BY SUBCATEGORY (BONUS)
//
exports.getBySubcategory = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT * FROM products
      WHERE subcategory_id = $1
      `,
      [req.params.id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};