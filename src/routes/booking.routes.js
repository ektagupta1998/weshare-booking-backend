const express = require("express");
const router = express.Router();

const {bookOrder} = require("../controllers/booking.controller");
const {cancelOrder} = require("../controllers/cancellation.controller");

router.post("/book", bookOrder);

router.delete("/:orderId", cancelOrder);

module.exports = router;