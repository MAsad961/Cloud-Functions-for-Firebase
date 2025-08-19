const functions = require("firebase-functions");
const nodemailer = require("nodemailer");
require("dotenv").config();

// Configure your SMTP transporter
const transporter = nodemailer.createTransport({
    service: "gmail", // or use "hotmail", "yahoo", etc.
    auth: {
        user: process.env.EMAIL_USER, // set in GCP Secret Manager / env
        pass: process.env.EMAIL_PASS, // set in GCP Secret Manager / env
    },
});

exports.sendEmail = functions.https.onRequest(async (req, res) => {
    try {
        if (req.method !== "POST") {
            return res.status(405).send({ error: "Only POST requests are allowed" });
        }

        const { to, subject, text } = req.body;

        if (!to || !subject || !text) {
            return res.status(400).send({
                error: "Missing required fields. Expected { to, subject, text }",
            });
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
        };

        await transporter.sendMail(mailOptions);

        return res.status(200).send({ success: true, message: "Email sent" });
    } catch (error) {
        console.error("Error sending email:", error);
        return res.status(500).send({ error: error.message });
    }
});
