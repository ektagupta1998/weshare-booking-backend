const cancellationService = require("../services/cancellation.service");

const cancelOrder = async (req, res) => {
  try {
    const result = await cancellationService.cancelBooking(
      req.params.orderId,
      req.body.reason,
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  cancelOrder,
};
