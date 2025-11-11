const Listing = require("../models/listing")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async (req,res)=> {
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs", {allListings, noListingsMsg: null});
};


module.exports.renderNewForm = (req, res) => {
    // res.send("working")
    const categories = Listing.schema.path("category").enumValues;
    res.render("./listings/new.ejs", {categories})
}

module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews", populate: {path: "author"},}).populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/Flyora")
    }
    console.log(listing);
    res.render("./listings/show.ejs", {listing});
    // res.send("conneted");
}

module.exports.createListing = async (req,res, next) => {
        // old version
        // let response = await geocodingClient.forwardGeocode({
        //      query: req.body.listing.location,
        //     limit: 1,
        // })
        // .send();

        // new version with country (version-01)
        // const query = `${req.body.listing.location}, ${req.body.listing.country}`;
        // const geoResponse = await geocodingClient.forwardGeocode({
        //     query,
        //     country: ['in'],
        //     limit: 1,
        // }).send();

        // if(!geoResponse.body.features || geoResponse.body.features.length === 0){
        //     req.flash("error", "Could not find location. Please enter a valid location.");
        //     return res.redirect("/Flyora/new")
        // }

        // new version with country (version-02)
        const {location , country} = req.body.listing;
        const query = `${location}, ${country}`.trim();

        //  If India → use country filter, else leave open
        const options = {
            query,
            limit: 1,
        };
        if(country.toLowerCase() === 'india'){
            options.countries  = ['in']
        }
        const geoResponse = await geocodingClient.forwardGeocode(options).send();
        if(!geoResponse.body.features || geoResponse.body.features.length === 0){
            req.flash("error", "Could not find location. Please enter a valid location.");
            return res.redirect("/Flyora/new")
        }


        // Extract  geomertry from response
        const geometry  = geoResponse.body.features[0].geometry 

        // console.log(response.body.features[0].geometry);
        // res.send("Done")
        // handle uploaded image
        let url = req.file.path;
        let filename = req.file.filename;
        // console.log(url, "...", filename)
        // let {title, description, image, price, location, country} = req.body; //1st way
        // let listing = req.body.listing; 
        // if(!req.body.listing){
        //     throw new ExpressError(400, "Send valid data for listing")
        // }
        // if(!req.body || !req.body.listing){   // ✅ pehle req.body check
        //     throw new ExpressError(400, "Send valid data for listing");
        // }

        //Create new listing 
        const newListing = new Listing(req.body.listing);
        // // console.log(req.user);
        newListing.owner = req.user._id;
        newListing.image = {url, filename};
        newListing.geometry = geometry 

        let saveListing = await newListing.save();
        console.log(saveListing);
        console.log("✅ New Listing Saved:", newListing.geometry);
        // if(!newListing.title){
        //     throw new ExpressError(400, "Title is missing!");
        // }
        // if(!newListing.description){
        //     throw new ExpressError(400, "Description is missing!");
        // }
        // if(!newListing.location){
        //     throw new ExpressError(400, "Location is missing!");
        // }
        // if(!newListing.country){
        //     throw new ExpressError(400, "country is missing!");
        // }
        await newListing.save();
        console.log(`✅ Coordinates for ${query}:`, geometry.coordinates);
        req.flash("success", "Successfully made a new listing")
        res.redirect("/Flyora");
        // console.log(newListing);
    }

module.exports.editListing = async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/Flyora")
    }

    // get category from schema enum values (same as renderNewForm)
    const categories = Listing.schema.path("category").enumValues;

    // handle case when image is missing
    let originalImageUrl = (listing.image && listing.image.url) ? listing.image.url : '/images/placeholder.png';

    // optional: make a smaller thumbnail variant if you want:
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250")

    // let originalImageUrl = listing.image.url
    // originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("./listings/edit.ejs", {listing, originalImageUrl, categories})
}

module.exports.updateListing = async (req, res) => {
    // if(!req.body.listing){
    //     throw new ExpressError(400, "Send valid data for listing")
    // }
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, {new: true});

    // loaction change hone par geocoding update karna hai(version-01)
    // if(req.body.listing.location && req.body.listing.location.trim() !== ""){
    //     const query = `${req.body.listing.location}, ${req.body.listing.country || ''}`.trim(); 
    //     const geoResponse = await geocodingClient.forwardGeocode({
    //         query,
    //         countries: ['in'],
    //         limit: 1,
    //     })
    //     .send();
    //     if(geoResponse.body.features.length > 0){
    //         listing.geometry =geoResponse.body.features[0].geometry;
    //         console.log("Updated coordinates:", listing.geometry.coordinates);
    //     }else{
    //         console.log("Location not found. Keeping previous coordinates.", query);
    //     }
    // }
    // loaction change hone par geocoding update karna hai(version-02)
    if(req.body.listing.location && req.body.listing.location.trim() !== ""){
        const {location, country} = req.body.listing;
        const query = `${location}, ${country}`.trim();
        const options = {
            query,
            limit: 1,
        };
        if(country && country.toLowerCase() === 'india'){
            options.countries  = ['in'];
        }
        const geoResponse = await geocodingClient.forwardGeocode(options).send();
        if(geoResponse.body.features.length > 0){
            listing.geometry = geoResponse.body.features[0].geometry;
            console.log("Updated coordinates:", listing.geometry.coordinates);
        }else{
            console.log("Could not update coordinates, keeping old geometry for:", query)
        }
    }

    // if new image is uploaded, replace the old one
    // if(typeof req.file !== 'undefined'){
    //     let url = req.file.path;
    //     let filename = req.file.filename;
    //     listing.image = {url, filename};
        // console.log("New coordinates:", listing.geometry.coordinates);
    //     await listing.save()
    // }
    // new image upload handling
    if(req.file){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename}
    }
    // console.log("New coordinates:", listing.geometry.coordinates);

    await listing.save()
   
    req.flash("update", "Successfully updated the listing")
    res.redirect(`/Flyora/${id}`);
}

module.exports.deleteListing = async(req,res) => {
     let {id} = req.params;
     let deleteListing = await Listing.findByIdAndDelete(id);
     console.log(deleteListing);
     req.flash("failure", "Successfully deleted a listing")
     res.redirect("/Flyora");
}


module.exports.filterByCategory = async (req, res) => {
    const {category} = req.params;
    //find all listing
    const allListings = await Listing.find({category});
    
    // Agar koi listing nhi mila to flash message aur redirect
    if(allListings.length === 0){
        req.flash("error", `No listing found ${category} category`);
        return res.redirect("/Flyora")
    }

    //render the same index page but filtered results ke sath
    //with noListingsMsg null because lisitngs mil gaya hai
    // res.render("./listings/index.ejs", {allListings, noListingsMsg: null});
    // no need for noListingsMsg here
    res.render("./listings/index.ejs", {allListings})
}