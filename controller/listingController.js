const Listing = require("../models/listing")
const mongoose = require("mongoose")
const { listingSchema } = require("../schema")
const { cloudinary } = require("../cloudConfig")
// index listing
module.exports.indexListing = async (req, res) => {
  try {
    const listings = await Listing.find({}).populate("owner", "username email")
    res.render("listings/index", { allListings: listings })
  } catch (error) {
    console.error("Error fetching listings:", error)
    req.flash("error", "Failed to load listings")
    res.redirect("/")
  }
}

// new listing
module.exports.newListing = (req, res) => {
  res.render("listings/new")
}

// show listing
module.exports.showListing = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid listing ID")
      return res.redirect("/")
    }
    const listing = await Listing.findById(id)
      .populate({ path: "reviews", populate: { path: "author" } })
      .populate("owner", "username email")
    if (!listing) {
      req.flash("error", "Listing not found")
      return res.redirect("/")
    }
    res.render("listings/show", { listing })
  } catch (error) {
    console.error("Error fetching listing:", error)
    req.flash("error", "Internal server error")
    res.redirect("/")
  }
}

// create new listing
module.exports.createListing = async (req, res) => {
  const result = listingSchema.validate(req.body)
  if (result.error) {
    req.flash("error", result.error.details[0].message)
    return res.redirect("/listings/new")
  }

  try {
    // ✅ Image required check
    if (!req.file) {
      req.flash("error", "Listing image is required!")
      return res.redirect("/listings/new")
    }

    const newListing = new Listing(req.body.listing)
    newListing.owner = req.user._id

    // ✅ Multer se image save karo
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    }

    await newListing.save()

    req.flash("success", "New listing created successfully!")
    res.redirect("/")
  } catch (error) {
    console.error("Error creating listing:", error)
    req.flash("error", "Failed to create listing")
    res.redirect("/listings/new")
  }
}

// edit listing
module.exports.editListing = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid listing ID")
      return res.redirect("/")
    }

    const listing = await Listing.findById(id)
    if (!listing) {
      req.flash("error", "Listing not found")
      return res.redirect("/")
    }
    let originalImage = listing.image.url

    res.render("listings/edit", { listing, originalImage })
  } catch (error) {
    console.error("Error fetching listing for edit:", error)
    req.flash("error", "Failed to load edit form")
    res.redirect("/")
  }
}

// update listing
module.exports.updateListing = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid listing ID")
      return res.redirect("/")
    }

    const listing = await Listing.findById(id)
    if (!listing) {
      req.flash("error", "Listing not found")
      return res.redirect("/")
    }

    // ✅ Text fields update
    listing.set(req.body.listing)

    // ✅ Agar naya image upload hua hai
    if (req.file) {
      // purana image Cloudinary se delete karo
      if (listing.image && listing.image.filename) {
        await cloudinary.uploader.destroy(listing.image.filename)
      }

      // naya image save karo
      listing.image = {
        url: req.file.path,
        filename: req.file.filename,
      }
    }

    await listing.save()

    req.flash("success", "Listing updated successfully")
    res.redirect(`/listings/${listing._id}`)
  } catch (error) {
    console.error("Error updating listing:", error)
    req.flash("error", "Failed to update listing")
    res.redirect("/")
  }
}

// delete listing

module.exports.destroyListing = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid listing ID")
      return res.redirect("/")
    }

    const deletedListing = await Listing.findByIdAndDelete(id)
    if (!deletedListing) {
      req.flash("error", "Listing not found")
      return res.redirect("/")
    }

    req.flash("success", "Listing deleted successfully")
    res.redirect("/")
  } catch (error) {
    console.error("Error deleting listing:", error)
    req.flash("error", "Failed to delete listing")
    res.redirect("/")
  }
}
