
const express = require("express");

require("dotenv").config();

const  mongoose = require("mongoose");

const app = express();
const userRoutes = require("./routes/userRoutes");
const imageRoutes = require("./routes/imageRoutes");

app.use(express.json());
app.use("/users", userRoutes);
app.use("/images", imageRoutes);

const port = process.env.PORT || 3000;

async function Dbconnection(){
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB successfully");
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
    }
};

Dbconnection();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


