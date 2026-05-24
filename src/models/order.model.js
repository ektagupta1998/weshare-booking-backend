const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
    },

    customerId: {
      type: String,
      required: true,
    },

    chargeId: {
      type: String,
    },

    amount: Number,

    currency: String,

    status: {
      type: String,
      enum: ["RESERVED", "CONFIRMED", "CANCELLED"],
      default: "RESERVED",
    },

    voucherUrl: String,

    activityDate: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);