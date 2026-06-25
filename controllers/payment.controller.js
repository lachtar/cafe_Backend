const pool = require('../config/db');

exports.createPayment = async (req, res) => {
  const { orderId, amount } = req.body;

  const payment = await pool.query(
    `INSERT INTO payments(order_id, amount, status)
     VALUES($1,$2,'PAID')
     RETURNING *`,
    [orderId, amount]
  );

  await pool.query(
    "UPDATE orders SET status='PAID' WHERE id=$1",
    [orderId]
  );

  res.json(payment.rows[0]);
};