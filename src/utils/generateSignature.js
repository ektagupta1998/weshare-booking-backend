const crypto = require("crypto");

const generateSignature = (
  supplierKey,
  secret
) => {
  const timestamp = Math.floor(
    Date.now() / 1000
  );

  const signature = crypto
    .createHash("sha256")
    .update(`${supplierKey}${secret}${timestamp}`)
    .digest("hex");

  return {
    signature,
    timestamp,
  };
};

module.exports = generateSignature;