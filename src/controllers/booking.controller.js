const bookingService = require("../services/booking.service");

const bookOrder = async (req, res) => {
  try {
    const order = await bookingService.createBooking(req.body);

    res.status(201).json({
      success: true,
      message: "Booking confirmed",
      data : order
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  bookOrder,
};
