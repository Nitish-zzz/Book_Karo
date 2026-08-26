const User = require("../models/user.js");


module.exports.signupForm = (req,res)=>{
    res.render("users/signup.ejs")
};

module.exports.signupUser = async(req,res,next)=>{
    try{
        let{username,email,password} = req.body;
        const newUser = new User({email,username});
        const registeredUser = await User.register(newUser,password);
        console.log(registeredUser);
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash('success',"Welcome to PropertyDekho");
            res.redirect("/listings");
        });
       
    }
    catch(e){
        // console.log(e);
        req.flash("error",e.message);
        res.redirect("/signup");
    }// puting them in try-catch le t us stay on the same page rather than redirecting us on the Alllisting page.
};

module.exports.loginForm =  (req,res)=>{
    res.render("users/login.ejs")
};

module.exports.loginUser = async(req,res)=>{
    console.log(`this is user val at time of login :${req.user}`);
    req.flash('success','Welcome Back to Property Dekho ');
    let redirecturl = res.locals.redirecturl || "/listings" ;
    res.redirect(redirecturl);
    // res.redirect( res.locals.redirecturl );
}

module.exports.logoutUser = (req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You have loged Out !");
        res.redirect("/listings");
    });
};