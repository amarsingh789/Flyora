const Listing = require('../models/listing')
const Review = require('../models/review')

module.exports.createReview = async(req, res) =>{
    console.log(req.params.id)
    let list = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id; //to associate the review with the user who created it
    // console.log(newReview)
    list.reviews.push(newReview);

    await newReview.save();
    await list.save();
    req.flash("success", "Successfully made a new review")
    res.redirect(`/Flyora/${list._id}`);
}

module.exports.deleteReview = async(req, res) =>{
    let {id, reviewId} = req.params;
    await Review.findByIdAndDelete(reviewId);

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}}); //pull is used to remove the reference of review from listing
    req.flash("failure", "Successfully deleted a listing")
    res.redirect(`/Flyora/${id}`);
}