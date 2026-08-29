if(process.env.NODE_ENV != "production"){
require('dotenv').config();
}
// console.log(process.env.Test);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const { title } = require("process");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingROuter = require("./routes/listing.js");
const reviewROuter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const port = process.env.PORT || 8080;
const session = require("express-session");
// const MongoStore = require("connect-mongo");
// ✅ Universal CJS/ESM resolver:
const connectMongo = require("connect-mongo");
const MongoStore = connectMongo.create ? connectMongo : (connectMongo.default || connectMongo.MongoStore || connectMongo);

const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require('passport-local');
const User = require("./models/user.js");


// View engine & static setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


//connection strings 
const mongo_url = 'mongodb://127.0.0.1:27017/Wonderlust';
const atlas_dburl = process.env.ATLAS_CON_STR;

///db connection


console.log("------------------");
console.log(`My cons string is :${atlas_dburl}`);

async function main() {
  await mongoose.connect(atlas_dburl);
}
main().then((res)=>{console.log("Connected to the Wonderlust DB .")}).catch((err)=>{console.log(err)});

// console.log("MongoStore exports:", require("connect-mongo"));

//defining store for session option using mongoconnect
const store = MongoStore.create({
  mongoUrl : atlas_dburl,
  crypto :{
    secret:process.env.SECRETE || "fallbacksecret",
  },
  touchAfter:24*3600,  
});

// To spot error in mongo store
store.on("error",(err)=>{
  console.log("ERROR IN MONGO SESSION STORE",err);
});

const sessionoptions = {
  store,
  secret:process.env.SECRETE || "fallbacksecret",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+ 7*24*60*60*1000 ,// this adds the time in milliseconds 
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
};

// Middleware setup (must be in this exact order)
app.use(session(sessionoptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate())); // Added ()
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//we will define it just before the api to be handled like here listings 
app.use((req,res,next)=>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.curruser = req.user;
  next();
});

//for root/home
// app.get("/",(req,res)=>{
// res.send("Hii I'm root .")
// });

//setup for testing password package and password-local-mogoose package
// app.get("/demouser",async(req,res)=>{
//   let user1 = new User({
//     email:"cutomer@gmail.com",
//     username:"customer"
//   })

//   let registeredUser = await User.register(user1,"password");
//   res.send(registeredUser);
  
// });



//for handling listings related requests
app.use("/listings",listingROuter);

//for reviews related tasks
app.use("/listings/:id/reviews",reviewROuter);

app.use("/",userRouter);

app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// app.use((err,req,res,next)=>{
//   let {statuscode = 500,message = "Some Unknown Error occured " }= err;
//   // res.status(statuscode).send(message);
//   res.status(statuscode).render("error.ejs",{err});
// });

app.use((err, req, res, next) => {
  // If response headers were already sent, delegate to default Express error handler
  if (res.headersSent) {
    return next(err);
  }
  let { statuscode = 500, message = "Some Unknown Error occured " } = err;
  res.status(statuscode).render("error.ejs", { err });
});

app.listen(port,()=>{
    console.log("Listening to port.")
});

