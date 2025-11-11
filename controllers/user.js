const User = require("../models/user")
module.exports.renderSignup = (req, res) => {
    res.render("users/signup.ejs")
}

module.exports.signup = async (req, res) => {
    try{
        let {email, username, password} = req.body;
        const newUser =  User({email, username});
        const registerUser = await User.register(newUser, password);
        console.log(registerUser);
        req.login(registerUser, (err) => {
            if(err){
                return next(err)
            }
            req.flash("success", "Welcome to Flyora");
            res.redirect("/Flyora")
        })
    }catch(e){
        req.flash("error", e.message);
        res.redirect("/signup")
    }
}


module.exports.renderLogin = (req, res) => {
    res.render("users/login.ejs")
}

module.exports.login = async(req, res) => {
                req.flash( "success" ,"welcome back to Flyora!");
                let redirectUrl = res.locals.redirectUrl || "/Flyora"
                res.redirect(redirectUrl)
}

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err){
            return next(err)
        }
        req.flash("success", "logged you out!");
        res.redirect("/Flyora")
    })
}