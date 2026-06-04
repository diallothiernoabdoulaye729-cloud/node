let nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ddounkire@gmail.com",
    pass: "jkoe opmr qxxi osuk",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

let mailOptions = {
  from: "ddounkire@gmail.com",
  to: "diallothiernoabdoulaye729@gmail.com",
  subject: "Sending Email using Node.js",
  text: " Abonnez vous",
html: `
    <img 
        src="https://th.bing.com/th/id/R.42eb1f34eb48d39f7519a18..."
        alt="Image"
    />
`,
  
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});