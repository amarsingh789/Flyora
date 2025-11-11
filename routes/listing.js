const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
// const ExpressError = require("../utils/expressError.js")
// const {listingSchema} = require("../schema.js")
const Listing = require("../models/listing.js")
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js")

const listingController = require("../controllers/listing.js")
const multer  = require('multer')
const { storage } = require("../cloudConfig.js")
const upload = multer({storage})

//category route
router.get("/category/:category", wrapAsync(listingController.filterByCategory))

//Search btn
router.get("/search", async(req, res) =>{
    const { q } = req.query;
    if(!q){
        req.flash("error", "Please enter a search term")
        return res.redirect("/Flyora")
    }
    const listings = await Listing.find({
        $or: [
            {title: new RegExp(q, "i")},
            {location: new RegExp(q, "i")},
            {country: new RegExp(q, "i")},
            {description: new RegExp(q, "i")},
            {category: new RegExp(q, "i")},
        ]
    });
    if(listings.length === 0){
        req.flash("error", `No results found for "${q}"`);
        return res.redirect("/Flyora")
    }
    // res.render("listings/index", {allListings, noListingsMsg: allListings.length === 0 ? `No listing found in ${category} category`: null})
    res.render("listings/index.ejs", {allListings: listings, noListingsMsg: null})
})

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync( listingController.createListing)) 

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm)

router.route("/:id")
    .get( wrapAsync(listingController.showListing ))
    .put( isLoggedIn ,isOwner, upload.single('listing[image]'), validateListing ,wrapAsync(listingController.updateListing))
    .delete( isLoggedIn, isOwner, wrapAsync(listingController.deleteListing))
    

// .put("/:id", isLoggedIn ,isOwner,  validateListing ,wrapAsync(listingController.updateListing))
// .delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing))

//INDEX ROUTE
// router.get("/", wrapAsync(listingController.index))

// //New Route
// router.get("/new", isLoggedIn, listingController.renderNewForm)

// //Show route
// router.get("/:id", wrapAsync(listingController.showListing ));

//Create New Route
// router.post("/",isLoggedIn, validateListing ,wrapAsync( listingController.createListing)
// )

//edit route
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.editListing))

//Update Route
// router.put("/:id", isLoggedIn ,isOwner,  validateListing ,wrapAsync(listingController.updateListing));


//DELETE ROUTE
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing))

module.exports = router;