class PaymentError extends Error {
  constructor(message) {
    super(message);

    this.name = "PaymentError";
  }
}

const chargeCustomer = async (customerId, amountInCents, currency) => {
  if (amountInCents > 100000) {
    throw new PaymentError("Payment declined");
  }

  return {
    chargeId: `ch_${Date.now()}`,
    amount: amountInCents,
    currency,
  };
};

const refundCharge = async (chargeId) => {
  return {
    refundId: `rf_${Date.now()}`,
    chargeId,
    status: "REFUNDED",
  };
};

module.exports = {
  chargeCustomer,
  refundCharge,
  PaymentError,
};
