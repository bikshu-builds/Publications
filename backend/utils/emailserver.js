const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',  // or your email provider
  auth: {
    user: "bikshutulimelli@gmail.com",
    pass: "lkbm omtc pfcy ndro",
  },
});

const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: "bikshutulimelli@gmail.com",
    to,
    subject,
    text,
  });
};

module.exports = { sendEmail };
