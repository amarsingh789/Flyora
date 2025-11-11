const express = require('express');
const router = express.Router();
const User = require("../models/user.js");
const user = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { route } = require('./listing.js');
const { saveRedirectUrl } = require('../middleware.js');

const userController = require("../controllers/user.js")

//2nd form of signup route
router.route("/signup")
    .get(userController.renderSignup)
    .post(wrapAsync(userController.signup));


//1st form of signup route    
// router.get("/signup", userController.renderSignup)

// router.post("/signup", wrapAsync(userController.signup));

// 2nd form of login route(2-way)
router.route("/login")
    .get( userController.renderLogin)
    .post( 
    saveRedirectUrl,
    passport.authenticate("local", 
        {failureRedirect: "/login", 
            failureFlash: true}),
            userController.login);

// 1st form of login route(1-way)
// router.get("/login", userController.renderLogin)

// router.post("/login", 
//     saveRedirectUrl,
//     passport.authenticate("local", 
//         {failureRedirect: "/login", 
//             failureFlash: true}),
//             userController.login);

router.get("/logout", userController.logout)

module.exports = router;