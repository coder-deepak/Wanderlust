const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage})

const listingController = require("../controller/listings.js");

router.route("/")
.get(wrapAsync(listingController.listingIndex))   //Index Route
.post(isLoggedIn, validateListing, upload.single('listing[image]'), wrapAsync(listingController.createListing));  //Create Route

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.get(wrapAsync(listingController.showListing))   //Show Route
.put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))  //Update Route
.delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));   //Delete Route

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;