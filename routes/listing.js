const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");

const {isLoggedIn,isOwner,Validationlisting} = require("../middleware.js");
const listingController = require("../controller/listing.js");
const multer = require("multer");
const {storage} = require("../coludeconfig.js");
const upload = multer({storage});//this is imp to where (in which folder the files gonna be saved)


//to make more readable and compact for the same routes
router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single('listing[image]'),
    Validationlisting,
    wrapAsync(listingController.createListing));


// .post( upload.single('listing[image]'),(req,res) =>{
    // res.send(req.file);
// });

//New
// accepting get req/
router.get("/new",isLoggedIn,listingController.renderNewForm);

router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    Validationlisting,
    wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListing))


//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));


//Indexpage
// router.get("/",wrapAsync(listingController.index));

// Create
// creating new listing and adding it to db
// router.post("/",isLoggedIn,Validationlisting,wrapAsync(listingController.createListing));


// show
//Read operating / individual listing 
// router.get("/:id",wrapAsync(listingController.showListing));

//Update Route
// router.put("/:id",isLoggedIn,isOwner, wrapAsync(listingController.updateListing));


//Delete Route
// router.delete("/:id",isLoggedIn,isOwner, wrapAsync(listingController.destroyListing));

 
module.exports = router;