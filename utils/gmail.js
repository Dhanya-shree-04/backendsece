const nodemailer = require("nodemailer");

let sendmail = async (email, username) => {
    // 1. Create transporter
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAILUSER,
            pass: process.env.GMAILPASS
        }
    });

    // 2. Compose message
    const messageformat = {
        from: process.env.GMAILUSER,
        to: email,
        subject: "Account creation",
        text: `Hi ${username}, your account has been created successfully.`,
        html: `<b>Hi ${username}, your account has been created successfully.</b>`
    };

    // 3. Send email
    await transporter.sendMail(messageformat);

    console.log("email sent");
};

module.exports = sendmail;