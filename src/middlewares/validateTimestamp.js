const validateTimestamp = (req, res, next) => {
  const timestamp = req.headers["x-timestamp"];

  if (!timestamp) {
    return res.status(400).json({
      message: "Missing timestamp",
    });
  }

  const currentTime = Math.floor(Date.now() / 1000);

  const difference = currentTime - Number(timestamp);

  if (difference > 300) {
    return res.status(401).json({
      message: "Request timestamp expired",
    });
  }

  next();
};

module.exports = validateTimestamp;
