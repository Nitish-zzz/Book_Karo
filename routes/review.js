const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {Vlaidationreview,isLoggedIn, isReviewAuthor} = require("../middleware.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const reviewController = require("../controller/review.js");


//post 
//saving reviews to Db
router.post("/",isLoggedIn,Vlaidationreview,wrapAsync(reviewController.createReview));

//delete
//deleting a review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview)); 

module.exports = router;