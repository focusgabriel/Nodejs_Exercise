/** @format */

let nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "charlesuchendu750@gmail.com",
    pass: "jewelley",
  },
});

let mailOptions = {
  from: "focusgabriel02@gmail.com",
  to: "charlesuchendu750@gmail.com",
  subject: "Sending Email using Node.js",
  text: "That was easy!",
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});
