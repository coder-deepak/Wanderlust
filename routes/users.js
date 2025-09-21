const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const userConroller = require("../controller/users.js");

router.route("/signup")
.get(userConroller.renderSignupForm )
.post(wrapAsync(userConroller.signupUser));

router.route("/login")
.get(userConroller.renderLoginForm)
.post(saveRedirectUrl, passport.authenticate("local", {failureRedirect: "/login", failureFlash: true}), userConroller.LoginUser);

router.get("/logout", userConroller.loguotUser);

module.exports = router;