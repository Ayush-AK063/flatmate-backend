const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true,
    },
    rating: 
        {
            type: Number,
            required: true,
        },
    User: {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phoneNumber: {
            type: String,
            required: true,
        },
        userID: {
            type: String,
            required: true,
        },
},  
    });

module.exports = mongoose.model("Feedback",feedbackSchema)  