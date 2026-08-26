const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,//the left side name must be alway same as this and the rightside is always depend on us how we defined them in the env file
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUDE_API_SECRET,
});


const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'propertydekho_DEV',
    allowedformat: ["png","jpg","jpeg"],
  },
});

module.exports ={
    cloudinary,
    storage,
};