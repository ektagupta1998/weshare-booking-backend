const axios = require("axios");

const generateSignature = require("./generateSignature");

const supplierKey = process.env.SUPPLIER_KEY;
const secret = process.env.SUPPLIER_SECRET;

const excursiaClient = axios.create({
  baseURL: process.env.EXCURSIA_BASE_URL,
});

excursiaClient.interceptors.request.use((config) => {
  const { signature, timestamp } = generateSignature(supplierKey, secret);

  config.headers.Authorization = `Bearer ${supplierKey}`;

  config.headers["X-Signature"] = signature;

  config.headers["X-Timestamp"] = timestamp;

  return config;
});

module.exports = excursiaClient;
