const { differenceInHours } = require("date-fns");

const calculateRefundPercentage = (activityDate) => {
  const hoursLeft = differenceInHours(new Date(activityDate), new Date());

  if (hoursLeft > 48) {
    return 100;
  }

  if (hoursLeft >= 24 && hoursLeft <= 48) {
    return 50;
  }

  return 0;
};

module.exports = calculateRefundPercentage;
