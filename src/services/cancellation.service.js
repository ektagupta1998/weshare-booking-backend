const Order = require("../models/order.model");

const excursiaClient = require("../utils/excursiaClient");

const { refundCharge } = require("../utils/payment");

const calculateRefundPercentage = require("../utils/refundCalculator");

const cancelBooking = async (orderId, reason) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new Error("Order not found");
  }

  const refundPercentage = calculateRefundPercentage(order.activityDate);

  const refundAmount = (order.amount * refundPercentage) / 100;

  try {
    await excursiaClient.delete(`/bookings/${order.bookingId}`, {
      data: {
        reason,
      },
    });
  } catch (error) {
    console.log("Mock booking not found, continuing cancellation flow");
  }

  let refundResponse = null;

  if (refundAmount > 0) {
    refundResponse = await refundCharge(order.chargeId);
  }

  order.status = "CANCELLED";

  await order.save();

  return {
    refundPercentage,
    refundAmount,
    refundResponse,
  };
};

module.exports = {
  cancelBooking,
};
