const express = require("express");

const cors = require("cors");

const morgan = require("morgan");

const bookingRoutes = require("./routes/booking.routes");
const mockExcursiaRoutes = require("./routes/mockExcursia.routes");

const app = express();

const path = require("path");

app.use(
  "/vouchers",
  express.static(
    path.join(__dirname, "../public/vouchers")
  )
);

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use("/api/orders", bookingRoutes);
app.use("/mock-api", mockExcursiaRoutes);

module.exports = app;