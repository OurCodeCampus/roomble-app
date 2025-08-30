const express = require("express");
const router = express.Router();
const { isLoggedIn, isReviewsAuthor } = require("../middleware");
const reviewController = require("../controller/reviewController");

// Review Route
// post Route
router.post("/listings/:id/reviews", isLoggedIn, reviewController.createReview);

// reviews delete route
router.delete(
  "/listings/:id/reviews/:reviewId",
  isLoggedIn,
  isReviewsAuthor,
  reviewController.destroyReview
);

module.exports = router;
