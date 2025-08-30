const express = require("express")
const router = express.Router()
const nodemailer = require("nodemailer")
const { body, validationResult } = require("express-validator")

router.post(
  "/send-message",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("message").notEmpty().withMessage("Message cannot be empty"),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      req.flash("error", errors.array()[0].msg)
      return res.redirect("/contact")
    }

    const { name, email, message } = req.body

    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        auth: {
          user: "myrl.breitenberg36@ethereal.email",
          pass: "B6k1Jm52DxmpWth2rP",
        },
      })

      await transporter.sendMail({
        from: `"${name}" <${email}>`,
        to: "support@travelmask.com",
        subject: `New Contact Form Message from ${name}`,
        text: `You received a new message:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
      })

      req.flash("success", "Message sent successfully")
      res.redirect("/")
    } catch (error) {
      console.error("Email Error:", error)
      req.flash("error", "Something went wrong while sending your message")
      res.redirect("/contact")
    }
  }
)

module.exports = router
