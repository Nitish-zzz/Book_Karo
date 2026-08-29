const ExpressError = require("./utils/ExpressError.js");
const Listing = require("./models/listing.js");
const {listingSchema,reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");

module.exports.isLoggedIn = (req,res,next) =>{
    // console.log(req);//check it in free time 
    // console.log(req.path,"..",req.originalUrl);
    if(!req.isAuthenticated()){
      //creating a new parameter in the session of req to save our redirecturl for future use
      req.session.redirecturl = req.originalUrl;
      req.flash("error","you must be logged in to create a listing !");
      return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirecturl = (req,res,next)=>{
  if(req.session.redirecturl){
    res.locals.redirecturl = req.session.redirecturl;
  }
  next();
}

// module.exports.isOwner = async(req,res,next) =>{
//   let {id} = req.params;
//   let listing = await Listing.findById(id);
//   if(!listing.owner._id.equals(res.locals.curruser._id)){
//     req.flash("error","You are not the owner of this listing.");
//     return res.redirect(`/listings/${id}`);
//   }next();
// }

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested does not exist!");
    return res.redirect("/listings");
  }
  if (!res.locals.curruser || !listing.owner._id.equals(res.locals.curruser._id)) {
    req.flash("error", "You are not the owner of this listing.");
    return res.redirect(`/listings/${id}`);
  }
  return next();
};


//for server side model error handling // server side validation error 
module.exports.Validationlisting = (req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    if (error){
      let errmsg = error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errmsg);
   } else {
        next(); // <-- THIS WAS MISSING
    }
}



module.exports.Vlaidationreview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
      let errmsg = error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errmsg);
    } else {
        next(); // <-- THIS WAS MISSING
    }
}

// module.exports.isReviewAuthor = async(req,res,next) =>{
//   let {id,reviewId} = req.params;
//   let review = await Review.findById(reviewId);
//   if(!review.author.equals(res.locals.curruser._id)){
//     req.flash("error","You are not the Author of this Review.");
//     return res.redirect(`/listings/${id}`);
//   }next();
// }

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!review) {
    req.flash("error", "Review not found!");
    return res.redirect(`/listings/${id}`);
  }
  if (!res.locals.curruser || !review.author.equals(res.locals.curruser._id)) {
    req.flash("error", "You are not the Author of this Review.");
    return res.redirect(`/listings/${id}`);
  }
  return next();
};