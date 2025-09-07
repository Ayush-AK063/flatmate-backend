const errorHandler = require('../utils/errorHandler');
const asyncError = require("../middleware/asyncError");
const Contact = require('../models/contactModel');

exports.sendMessage = asyncError(async (req,res,next) => {
    const {name, email, message , subject} = req.body;
    if (!email || !message || !name || !subject) {
        return next(new errorHandler("Please fill name, email and message", 400))
    }
    const contactData = await Contact.create({
        name,
        email,
        subject,
        message
    })
    res.status(201).json({
        status:true,
        message:"Thank You, Message sent Successfully"
    })
});

exports.getMessages = asyncError(async (req,res,next) => {
    const messages = await Contact.find();
    res.status(200).json({
        status:true,
        message:"Successfull",
        data:messages
    })
});

exports.deleteMessage = asyncError(async (req,res,next) => {
    const message = await Contact.findById(req.params.id);
    if (!message) {
        return next(new errorHandler("Message not found", 404))
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({
        status:true,
        message:"Message deleted successfully"
    })
});
