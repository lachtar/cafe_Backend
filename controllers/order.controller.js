const pool = require('../config/db');

exports.createOrder = async (req, res) => {
  const { userId, items } = req.body;

  let total = 0;

  for (let item of items) {
    total += item.price * item.quantity;
  }

  const orderResult = await pool.query(
    "INSERT INTO orders(user_id, total, status) VALUES($1,$2,'PENDING') RETURNING *",
    [userId, total]
  );

  const order = orderResult.rows[0];

  for (let item of items) {
    await pool.query(
      `INSERT INTO order_items(order_id, product_id, quantity, price)
       VALUES($1,$2,$3,$4)`,
      [order.id, item.product_id, item.quantity, item.price]
    );
  }

  res.json({ message: "Order created", order });
};

exports.getOrders = async (req, res) => {
  const result = await pool.query(`
    SELECT * FROM orders ORDER BY created_at DESC
  `);

  res.json(result.rows);
};

exports.updateStatus = async (req, res) => {
  const result = await pool.query(
    "UPDATE orders SET status=$1 WHERE id=$2 RETURNING *",
    [req.body.status, req.params.id]
  );

  res.json(result.rows[0]);
};