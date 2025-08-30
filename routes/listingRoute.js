const express = require("express")
const router = express.Router()
const { isLoggedIn, isOwner } = require("../middleware")
const listingController = require("../controller/listingController")
const multer = require("multer")
const { storage } = require("../cloudConfig")
const { parse } = require("dotenv")
const parser = multer({ storage: storage })

// Index Route
router.get("/", listingController.indexListing)

// New Route
router.get("/listings/new", isLoggedIn, listingController.newListing)
// Create Route
router.post(
  "/",
  isLoggedIn,
  parser.single("image"),
  listingController.createListing
)

router
  .route("/listings/:id")
  .put(
    isLoggedIn,
    isOwner,
    parser.single("image"),
    listingController.updateListing
  )
  .delete(isLoggedIn, isOwner, listingController.destroyListing)
  .get(listingController.showListing)

router.get(
  "/listings/:id/edit",
  isLoggedIn,
  isOwner,
  listingController.editListing
)

router.get("/terms", (req, res) => {
  res.render("listings/terms")
})

router.get("/privacy", (req, res) => {
  res.render("listings/privacy")
})

router.get("/about", (req, res) => {
  res.render("listings/about")
})
router.get("/contact", (req, res) => {
  res.render("listings/contact")
})

module.exports = router
