const Review = require("../models/review");
const Listing = require("../models/listing");

// create review
module.exports.createReview = async (req, res) => {
  try {
    let listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).send("Listing not found");
    }

    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    console.log("Review added successfully:", newReview);
    req.flash("success", "Review added successfully");
    res.redirect(`/listings/${listing._id}`); //
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).send("Internal Server Error");
  }
};

// delete review
module.exports.destroyReview = async (req, res) => {
  try {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
      $pull: { reviews: reviewId },
    });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "successfully deleted review");
    res.redirect(`/listings/${id}`);
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).send("Internal Server Error");
  }
};
