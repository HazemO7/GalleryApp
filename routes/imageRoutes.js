const express = require("express");

const router = express.Router();
//importing the controller function
const { addImageController } = require("../controllers/imagController");
//importing the middleware for image upload
const uploadImageProduct = require("../Middleware/uplodeImage");
// Route for image upload
router.post("/upload", uploadImageProduct, addImageController);

module.exports = router;


