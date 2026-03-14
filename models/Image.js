const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
    // userId:{
    //     type:mongoose.Schema.Types.ObjectId,
    //     ref:"User",
    //     required:true
    // },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    imageFileName:{
        type:String,
        required:true
    }

    },{timestamps:true});

//exporting the model
const Image = mongoose.model("Image",imageSchema);
module.exports = Image;