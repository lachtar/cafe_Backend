const router = require("express").Router();
const controller = require("../controllers/payment.controller");
const auth = require("../middlware/auth");

// ➕ Create payment (auth required)
router.post("/", auth, controller.createPayment);

module.exports = router;