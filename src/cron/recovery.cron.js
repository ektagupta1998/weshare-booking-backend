const cron = require("node-cron");

const Order = require("../models/order.model");

const excursiaClient = require(
  "../utils/excursiaClient"
);

const {
  refundCharge,
} = require("../utils/payment");

cron.schedule("0 * * * *", async () => {
  console.log(
    "Running recovery cron job..."
  );

  const thirtyMinutesAgo = new Date(
    Date.now() - 30 * 60 * 1000
  );

  const stuckOrders = await Order.find({
    status: "RESERVED",
    createdAt: {
      $lte: thirtyMinutesAgo,
    },
  });

  let resolved = 0;

  let failed = 0;

  let skipped = 0;

  for (const order of stuckOrders) {
    try {
      const statusResponse =
        await excursiaClient.get(
          `/bookings/${order.bookingId}`
        );

      const booking =
        statusResponse.data;

      if (
        booking.status === "CONFIRMED"
      ) {
        order.status = "CONFIRMED";

        order.voucherUrl =
          booking.voucher?.pdfUrl || "";

        await order.save();

        resolved++;

        continue;
      }

      try {
        const confirmResponse =
          await excursiaClient.post(
            `/bookings/${order.bookingId}/confirm`,
            {
              confirmationCode:
                "AUTO_CONFIRM",
            }
          );

        order.status =
          confirmResponse.data.status;

        order.voucherUrl =
          confirmResponse.data.voucher?.pdfUrl ||
          "";

        await order.save();

        resolved++;
      } catch (confirmError) {
        /*
          REFUND
        */

        await refundCharge(
          order.chargeId
        );

        await excursiaClient.delete(
          `/bookings/${order.bookingId}`,
          {
            data: {
              reason:
                "Auto recovery failed",
            },
          }
        );

        order.status =
          "CANCELLED";

        await order.save();

        failed++;
      }
    } catch (error) {
      console.log(
        `Failed order ${order._id}`
      );

      failed++;
    }
  }

  console.log({
    resolved,
    failed,
    skipped,
  });
});