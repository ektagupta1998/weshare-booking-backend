const fs = require("fs");

const path = require("path");

const generateVoucher = async (
  booking
) => {

  const fileName = `${booking.bookingId}.html`;

 const vouchersDir = path.join(__dirname,"../../public/vouchers");

if (!fs.existsSync(vouchersDir)) {
  fs.mkdirSync(vouchersDir, {
    recursive: true,
  });
}

const filePath = path.join(vouchersDir,fileName);

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Voucher</title>

    <style>

      body{
        font-family: Arial;
        background:#f5f5f5;
        padding:40px;
      }

      .voucher{
        max-width:800px;
        margin:auto;
        background:white;
        border-radius:10px;
        overflow:hidden;
        box-shadow:0 0 10px rgba(0,0,0,0.2);
      }

      .header{
        background:#0b3d91;
        color:white;
        padding:20px;
      }

      .section{
        padding:20px;
      }

      .title{
        font-size:28px;
        font-weight:bold;
      }

      .info{
        margin-top:10px;
        line-height:1.8;
      }

      .status{
        color:green;
        font-weight:bold;
      }

      .footer{
        background:#eee;
        padding:20px;
        text-align:center;
      }

    </style>

  </head>

  <body>

    <div class="voucher">

      <div class="header">
        <h1>EXCURSIA</h1>
        <p>Activity Voucher</p>
      </div>

      <div class="section">

        <div class="title">
          Dubai Marina Cruise
        </div>

        <div class="info">

          <p>
            <strong>Booking ID:</strong>
            ${booking.bookingId}
          </p>

          <p>
            <strong>Customer:</strong>
            ${booking.customerName}
          </p>

          <p>
            <strong>Email:</strong>
            ${booking.email}
          </p>

          <p>
            <strong>Date:</strong>
            ${new Date(booking.activityDate).toDateString()}
          </p>

          <p>
            <strong>Status:</strong>
            <span class="status">
              ${booking.status}
            </span>
          </p>

          <p>
            <strong>Amount:</strong>
            ${booking.amount}
            ${booking.currency}
          </p>

        </div>

      </div>

      <div class="footer">
        Thank you for booking with Excursia
      </div>

    </div>

  </body>
  </html>
  `;

  fs.writeFileSync(filePath, html);

 return `${process.env.BASE_URL}/vouchers/${fileName}`;
};

module.exports = generateVoucher;