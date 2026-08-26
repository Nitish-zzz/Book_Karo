const Listing = require("../models/listing.js"); 

module.exports.index =  async(req,res,next)=>{
let alllisting = await Listing.find({});
res.render("listings/index.ejs",{alllisting});
// res.send("HIII");
};

module.exports.renderNewForm = (req,res)=>{
    res.render("listings/new.ejs",);
};

module.exports.showListing = async(req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    //  console.log(currlisting);
    if(!listing){
      req.flash("error","Listing u requested for doesn't exist.");
      res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs",{listing});
};

module.exports.createListing=async(req,res,next)=>{
  // if(!req.body || !req.body.listing){
  //   throw new ExpressError(400,"Send Valid Listing Data");
  // }  
        let url = req.file.path;
        let filename = req.file.filename;
        // console.log(url,"..",filename);
        let listing = req.body.listing;
        // // console.log(listing);
        const newlisting = new Listing(listing);//new Listing(req.body.listing);
        newlisting.owner = req.user._id;
        newlisting.image = {url,filename};
        await newlisting.save();
        req.flash("success","New Listing Created Successfully.");
        res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res,next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
   if(!listing){
      req.flash("error","Listing u requested for doesn't exist.");
      res.redirect("/listings");
    }
    let originalImgUrl = listing.image.url;
    originalImgUrl=originalImgUrl.replace("/upload","/upload/w_250") ;
  res.render("listings/edit.ejs", { listing,originalImgUrl });
};

module.exports.updateListing = async (req, res ,next) => {
  if(!req.body || !req.body.listing){
    throw new ExpressError(400,"Send Valid Listing Data");
  }
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });


  if(typeof req.file !== "undefined"){
  let url = req.file.path;
  let filename = req.file.filename;
  listing.image = {url,filename};
  await listing.save();}

  req.flash("success"," Listing Updated Successfully.");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res ,next) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  // req.flash("success"," Listing Deleted Successfully.");
  // console.log(deletedListing);
  res.redirect("/listings");
};

