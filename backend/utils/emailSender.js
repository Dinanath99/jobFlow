const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text, html) => {
  // Configure the SMTP transporter
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com", // e.g., smtp.gmail.com
    port: 587, // Use 465 for SSL
    secure: false, // Set to true if using port 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: process.env.SMTP_USER,
    to, // Recipient's email address
    subject, // Email subject
    text, // Email body (plain text)
    html, // Email body (HTML)
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

module.exports = sendEmail;
