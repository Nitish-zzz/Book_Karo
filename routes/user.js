const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirecturl} = require("../middleware.js")
const userController = require("../controller/user.js");

router.route("/signup")
.get(userController.signupForm)
.post(wrapAsync(userController.signupUser));


router.route("/login")
.get(userController.loginForm)
.post(saveRedirecturl, passport.authenticate("local",{failureRedirect:"/login", failureFlash:true}),userController.loginUser);


// router.get("/signup" ,userController.signupForm);

// router.post("/signup" , wrapAsync(userController.signupUser));


// router.get("/login" ,userController.loginForm);

// router.post("/login" ,saveRedirecturl, passport.authenticate("local",{failureRedirect:"/login", failureFlash:true}),userController.loginUser);

 
router.get("/logout",userController.logoutUser);

module.exports = router ;