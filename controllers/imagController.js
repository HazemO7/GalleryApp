const express = require("express");

const Image = require("../models/Image");
const uploadImageProduct = require("../Middleware/uplodeImage");

// Controller function to handle image upload

const addImageController = async (req, res) => {
    try {
        const { title, description } = req.body;
        const imageUrl = req.file ? req.file.path : null;
        if (!imageUrl) {
            return res.status(400).json({ message: "Image file is required" });
        }

        const newImage = new Image({
            title,
            description,
            imageFileName: imageUrl
        });

        await newImage.save();
        res.status(201).json({ message: "Image uploaded successfully", image: newImage });
    } catch (error) {
        console.error("Error uploading image:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = { addImageController };