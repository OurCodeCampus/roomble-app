const express = require("express")
const router = express.Router()
const Feedback = require("../models/feedback")

// Feedback form POST route
router.post("/feedback", async (req, res) => {
  try {
    const { name, email, message } = req.body

    const newFeedback = new Feedback({ name, email, message })
    await newFeedback.save()

    // Flash message success
    req.flash("success", "Feedback submitted successfully!")
    res.redirect("/") // Redirect to home or feedback page
  } catch (err) {
    console.error(err)

    // Flash message error
    req.flash("error", "Error submitting feedback. Please try again.")
    res.redirect("/")
  }
})

module.exports = router
