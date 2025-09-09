// server.js
const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Test Route
app.get("/", (req, res) => {
  res.send("✅ Portfolio backend is running!");
});

// Contact Form Route
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  console.log("📩 Incoming message:", { name, email, message });

  try {
    // Gmail transporter setup (use App Password)
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "prathamsetia21@gmail.com",        // ✅ your Gmail
        pass: "dziddumbgipdwami"      // ✅ Gmail App Password
      }
    });

    // Email details
    let mailOptions = {
      from: "prathamsetia21@gmail.com",          // ✅ fixed sender
      replyTo: email,                       // ✅ user’s email
      to: "prathamsetia21@gmail.com",       // ✅ your receiving email
      subject: `New message from ${name}`,
      text: message
    };

    await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully!");
    res.status(200).json({ msg: "Message sent successfully ✅" });
  } catch (err) {
    console.error("❌ Error sending email:", err.message);
    res.status(500).json({ msg: "❌ Failed to send message" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
