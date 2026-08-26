const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initdata = require("./data.js");


///db connection
const mongo_url = 'mongodb://127.0.0.1:27017/Wonderlust';

async function main() {
  await mongoose.connect(mongo_url);
}
main().then((res)=>{console.log("Connected to the Wonderlust DBmass  .")}).catch((err)=>{console.log(err)});


const initDB = async()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({...obj,owner:"6a85c0ffe00bfafd79ebe049"}));
    await Listing.insertMany(initdata.data);
    console.log("Mass Data Saved to DB.");
};

initDB();

