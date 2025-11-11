const express = require('express');
const router = express.Router({mergeParams:  true}); //mergeParams is used to access the params from the parent route
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/expressError.js")
// const {reviewSchema} = require("../schema.js")
const Review = require("../models/review.js")
const Listing = require("../models/listing.js")
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const review = require('../models/review.js');
const reviewController  = require('../controllers/review.js');




//Reviews Route
// post review route
router.post("/", isLoggedIn,validateReview ,wrapAsync(reviewController.createReview))

//Delete Review Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor,wrapAsync(reviewController.deleteReview))

module.exports = router;