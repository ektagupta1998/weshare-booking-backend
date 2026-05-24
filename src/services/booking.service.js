const excursiaClient = require("../utils/excursiaClient");

const Order = require("../models/order.model");
const generateVoucher = require("../utils/generateVoucher");
const {chargeCustomer,refundCharge} = require("../utils/payment");

const createBooking = async (data) => {
  let reservation;

  let payment;
  try {

    const existingOrder = await Order.findOne({
        customerId: data.customerId,
        activityDate: data.date,
        status: {
          $in: ["RESERVED", "CONFIRMED"],
        },
      });

  if (existingOrder) {
    throw new Error(
      "Booking already exists for this date"
    );
  }

    const reservationResponse =
      await excursiaClient.post("/bookings", {
        productId: data.productId,
        optionId: data.optionId,
        date: data.date,
        units: data.units,
        contact: data.contact,
      });

    reservation = reservationResponse.data;

    try {
      payment = await chargeCustomer(
        data.customerId,
        reservation.pricing.total,
        reservation.pricing.currency
      );
    } catch (paymentError) {
      
      await excursiaClient.delete(
        `/bookings/${reservation.uuid}`,
        {
          data: {
            reason: "Payment failed",
          },
        }
      );

      throw new Error(
        "Payment failed. Reservation cancelled."
      );
    }


    let confirmedBooking;

    try {
      const confirmResponse =
        await excursiaClient.post(
          `/bookings/${reservation.uuid}/confirm`,
          {
            confirmationCode: "AUTO_CONFIRM",
          }
        );

      confirmedBooking = confirmResponse.data;
    } catch (confirmError) {
      
      await refundCharge(payment.chargeId);

      await excursiaClient.delete(
        `/bookings/${reservation.uuid}`,
        {
          data: {
            reason: "Confirmation failed",
          },
        }
      );

      throw new Error(
        "Booking confirmation failed. Payment refunded and reservation cancelled."
      );
    }

    const voucherUrl = await generateVoucher({
    bookingId: confirmedBooking.uuid,
    customerName:  data.contact.firstName + " " + data.contact.lastName,
    email: data.contact.email,
    activityDate: data.date,
    status: confirmedBooking.status,
    amount: confirmedBooking.pricing.total,
    currency: confirmedBooking.pricing.currency,
  });

    const order = await Order.create({
      bookingId: confirmedBooking.uuid,
      customerId: data.customerId,
      chargeId: payment.chargeId,
      amount: confirmedBooking.pricing.total,
      currency: confirmedBooking.pricing.currency,
      status: confirmedBooking.status,
      // voucherUrl: confirmedBooking.voucher?.pdfUrl || "",
      voucherUrl: voucherUrl,
      activityDate: data.date,
    });


    return order;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createBooking,
};