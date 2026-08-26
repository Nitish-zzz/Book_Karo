const mongoose = require("mongoose");
const Schema = mongoose.Schema ;
const Review = require("./review.js");//its necessary fordeletion of all reviews related to a listings 
// const User = require("./user.js");//not required 

const listingSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    image:{
        url:String,
        filename:String,
        // type:String,
        // default:"https://images.pexels.com/photos/27683986/pexels-photo-27683986.jpeg",
        // set :(v) => v === "" ? "https://images.pexels.com/photos/27683986/pexels-photo-27683986.jpeg" : v
    },
    price:{
        type:Number
    },
    location:{
        type:String
    },
    country:{
        type:String
    },
    reviews:[{
        type:Schema.Types.ObjectId,
        ref:"review"
    },],
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
});

const listing = mongoose.model("listing",listingSchema);

module.exports = listing;

