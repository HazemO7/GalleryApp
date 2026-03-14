const express = require("express");
const router = express.Router();

//importing the controller function
const { registerUserController , loginUserController} = require("../controllers/authController");
//importing the middleware for image upload

//route for user registration
router.post("/register", registerUserController);
//route for user login
router.post("/login", loginUserController);

module.exports = router;


