const errorHandler = require('../utils/errorHandler');
const asyncError = require("../middleware/asyncError");
const Property = require('../models/Property');
const {getDataUri} = require("../utils/dataUri.js");
const cloudinary = require("cloudinary");

exports.test = asyncError( async (req,res,next)=> {
    console.log(req.body);
    res.json({message:"success"})
})


//upload media
exports.uploadMedia = asyncError( async (req,res,next) => {
    const file = req.file;
    if (!file) {
        return next(new errorHandler("Please provide image", 400));
    }
    const fileUri = getDataUri(file);
    const mycloud = await cloudinary.v2.uploader.upload(fileUri.content);
    res.status(201).json({
        status:true,
        message:"Image Uploaded Successfully",
        data:{
            public_id: mycloud.public_id,
            url: mycloud.secure_url,
        }
    })
})

//delete media
exports.deleteMedia = asyncError( async (req,res,next) => {
    const {public_id} = req.body;
    if (!public_id) {
        return next(new errorHandler("Please provide image", 400));
    }
   
    await cloudinary.v2.uploader.destroy(public_id);
    res.status(201).json({
        status:true,
        message:"Image deleted successfully",
    })
})



exports.createProperty = asyncError( async (req,res,next) => {
    const { Name, Price, Area, Rooms, Bathrooms , PropertyType , SeaterType ,genderType, } = req.body;
    if (!PropertyType || !Name || !Price  || !Area || !Rooms || !Bathrooms || !SeaterType || !genderType) {
        return next(new errorHandler("Please provide all the details", 400));
    }
    
    const {Image} = req.body;
    if (!Image) {
        return next(new errorHandler("Please provide image", 400));
    }   

    const { Street, City, State, Zip, Country , AreaAddress} = req.body;
    if (!Street || !City || !State || !Zip || !Country || !AreaAddress) {
        return next(new errorHandler("Please provide proper address", 400));
    }

    
    const ImageArray = JSON.parse(Image);

    const result = await Property.create({
        PropertyType,
        Details:{
            Name,
            Price,
            Address:{
                Street,
                Area:AreaAddress,
                City,
                State,
                Zip,
                Country
            },
            Area,
            Rooms,
            Bathrooms,
            Image: ImageArray,
            SeaterType:SeaterType,
            featured: false,
            genderType:genderType
        },
    });

    
    

    res.status(201).json({
        status:true,
        message:"Data created successfully",
    })
})

//edit property
exports.updateAllData = asyncError( async (req,res,next) => {
    const { Name, Price, Area, Rooms, Bathrooms , PropertyType , SeaterType ,genderType , featured} = req.body;
    
    
    if (!featured || !PropertyType || !Name || !Price  || !Area || !Rooms || !Bathrooms || !SeaterType || !genderType) {
        return next(new errorHandler("Please provide all the details", 400));
    }
    const { Street, City, State, Zip, Country , AreaAddress} = req.body;
    if (!Street || !City || !State || !Zip || !Country || !AreaAddress) {
        return next(new errorHandler("Please provide proper address", 400));
    }
    const {Image} = req.body;
    if (!Image) {
        return next(new errorHandler("Please provide image", 400));
    }
    const ImageArray = JSON.parse(Image);


    const result = await Property.findByIdAndUpdate(req.params.id, {
        PropertyType:PropertyType,
        Details:{
            Name,
            Price,
            Address:{
                Street,
                Area:AreaAddress,
                City,
                State,
                Zip,
                Country
            },
            Area,
            Rooms,
            Bathrooms,
            Image: ImageArray ,
            SeaterType:SeaterType,
            Featured: featured,
            genderType:genderType
        },
    });
    res.status(201).json({
        status:true,
        message:"Data updated successfully",
    })
})


exports.getAllData = asyncError( async (req,res,next) => {
    let allData = await Property.find();
    res.status(200).json({
        status:true,
        message:"success",
        data:allData
    })
})


exports.getOneAllData = asyncError(async (req, res, next) => {
    let allData = await Property.findById(req.params.id);
    if (!allData) {
        return next(new errorHandler("Data not found", 404));
    }
    res.status(200).json({
        status: true,
        message:"Success",
        data:allData
    })
})
 //get all subjects  Data   
 exports.getCategoryData = asyncError(async (req, res, next) => {
    const { PropertyType } = req.params;


    let allData = await Property.find({ "PropertyType": PropertyType });

    if (allData.length === 0) {
        return next(new errorHandler("Data not found", 404));
    }

    res.status(200).json({
        status:true,
        message:"success",
        data:allData
    })
});

//search using location
exports.searchLocation = asyncError(async (req, res, next) => {
    const {state , city , type , page , area} = req.query;
    if (!state || !city || !type || !page || !area) {
        return next(new errorHandler("Please provide all the details", 400));
    }
    const limit = 10;
    const startIndex = (page - 1) * limit;
    const totalPage = await Property.find({ "Details.Address.State": state , "Details.Address.City": city, "Details.Address.Area": area , "PropertyType": type }).countDocuments();
    const endIndex = page * limit;
    const results = await Property.find({ "Details.Address.State": state , "Details.Address.City": city , "Details.Address.Area": area, "PropertyType": type }).limit(limit).skip(startIndex);

    if (results.length === 0) {
        return next(new errorHandler("Data not found", 404));
    }
    res.status(200).json({
        status: true,
        message:"Success",
        totalPage:totalPage,
        data:results
    })
})

//get featured property 
exports.getFeaturedProperty = asyncError(async (req, res, next) => {
    let allData = await Property.find({ "Details.Featured": true });
    if (allData.length === 0) {
        return next(new errorHandler("Data not found", 404));
    }
    res.status(200).json({
        status: true,
        message:"Success",
        data:allData
    })
})

//get 10 property at one time with page number
exports.getPagination = asyncError(async (req, res, next) => {
    const page = parseInt(req.query.page);
    const limit = 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const results = await Property.find().limit(limit).skip(startIndex);
    res.status(200).json({
        status: true,
        message:"Success",
        data:results
    })
})

//delete property
exports.deleteProperty = asyncError(async (req, res, next) => {
    const data = await Property.findById(req.params.id);
    if (!data) {
        return next(new errorHandler("Data not found", 404));
    }
    //delete all iamges
    const ImageArray = data.Details.Image;
    for (let i = 0; i < ImageArray.length; i++) {
        await cloudinary.v2.uploader.destroy(ImageArray[i].public_id);
    }
    await Property.findByIdAndDelete(req.params.id);
    res.status(200).json({
        status: true,
        message:"Data deleted successfully"
    })
})







