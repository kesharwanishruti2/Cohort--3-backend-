
import transporter from "../config/mail.config.js";

 async function sendEmail() {
    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "your-receiver@gmail.com",
        subject: "Testing Nodemailer",
        text: "Hello! This is my first email."
    });

    return info;
}

export default sendEmail