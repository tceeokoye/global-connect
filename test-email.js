import nodemailer from "nodemailer";

async function testEmail() {
  let transporter = nodemailer.createTransport({
    host: "smtp.zeptomail.com",
    port: 587,
    secure: false,
    auth: {
      user: "emailapikey", // literal string
      pass: "wSsVR60j/h/1CqYsnjT/Iu1pmAlRDw/1Q0940Fry6XatGvqWp8c9n0zIBVOkHKAYQ2NgHTRE8bN6yRwH0mEPj9t8zQoECiiF9mqRe1U4J3x17qnvhDzJX2RZkRqOLogKxA9rmmdkFcok+g==" // full API key
    },
  });

  let info = await transporter.sendMail({
    from: '"Global Connect" <support@theglobalconnectllc.com>',
    to: " info@theglobalconnectllc.com",
    subject: "Test Email",
    html: "<p>Email works!</p>",
  });

  console.log("Message sent:", info.messageId);
}

testEmail().catch(console.error);
