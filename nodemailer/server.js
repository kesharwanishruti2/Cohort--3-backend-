
import "dotenv/config";
import app from "./app/app.js";
import transporter from "./config/mail.config.js";
import sendEmail from "./service.js/email.service.js";

async function startServer() {
    try {
        await transporter.verify();
        console.log("SMTP connection successful");

        const result = await sendEmail();
        console.log("Email sent:", result.messageId);

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });

    } catch (error) {
        console.log("Error:", error.message);
    }
}

startServer();
