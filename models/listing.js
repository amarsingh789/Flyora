const mongoose = require("mongoose");
const review = require("./review");
const { required } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema ({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    image: {
    url: String,
    filename: String,    
    },
    price: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref : "User"
    },
    geometry: {
        type: {
            type: String,
            enum: ['Point'], //location must be a point
            required: true
        },
        coordinates: {
            type: [Number],
            require: true
        }
    },
    // Feature build for category fillters
    category: {
        type: String,
        enum: ["trending","room","iconicCities","mountains","castles","amazingPools","camping","farms","arctic","domes","lake"],
        required: true
    }
});

listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing){
        await review.deleteMany({_id: {$in: listing.reviews}})
    } 
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;