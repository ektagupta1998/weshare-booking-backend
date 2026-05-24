const express = require("express");
const router = express.Router();
const validateTimestamp = require("../middlewares/validateTimestamp");
router.use(validateTimestamp);
const bookings = new Map();

router.post("/bookings", (req, res) => {
  const bookingId = `bk_${Date.now()}`;

  const booking = {
    uuid: bookingId,

    status: "RESERVED",

    pricing: {
      total: 15000,
      currency: "USD",
    },

    voucher: {
      pdfUrl: "",
    },
  };

  bookings.set(bookingId, booking);

  res.status(201).json(booking);
});



router.post("/bookings/:id/confirm", (req, res) => {
  const booking = bookings.get(req.params.id);

  if (!booking) {
    return res.status(404).json({
      message: "Booking not found",
    });
  }

  booking.status = "CONFIRMED";

  booking.voucher = {
    pdfUrl: "https://example.com/voucher.pdf",
  };

  bookings.set(req.params.id, booking);

  res.json(booking);
});


router.get("/bookings/:id", (req, res) => {
  const booking = bookings.get(req.params.id);

  if (!booking) {
    return res.status(404).json({
      message: "Booking not found",
    });
  }

  res.json(booking);
});


router.delete("/bookings/:id", (req, res) => {
  const booking = bookings.get(req.params.id);

  if (!booking) {
    return res.status(404).json({
      message: "Booking not found",
    });
  }

  booking.status = "CANCELLED";

  bookings.set(req.params.id, booking);

  res.json({
    success: true,
    booking,
  });
});

module.exports = router;
