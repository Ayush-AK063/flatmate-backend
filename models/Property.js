const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
    PropertyType: {
        type: String,
        required: true,
    },
    Occupied: {
        type: Boolean,
        default: false,
    },
    Details: {
        Name: {
            type: String,
            required: true,
        },
        genderType: {
            type: String,
            required: true,
        },
        Featured:{
            type: Boolean,
            default: false,
        },
        Image: [{
            public_id: {
              type: String,
              required: true,
            },
            url: {
              type: String,
              required: true,
            },
          }],
        Price: {
            type: Number,
            required: true,
        },
        Address: {
            Street: {
                type: String,
                required: true,
            },
            Area: {
                type: String,
                required: true,
            },
            City: {
                type: String,
                required: true,
            },
            State: {
                type: String,
                required: true,
            },
            Zip: {
                type: Number,
                required: true,
            },
            Country: {
                type: String,
                required: true,
            },
        },
        Area: {
            type: String,
            required: true,
        },
        Rooms: {
            type: Number,
            required: true,
        },
        Bathrooms: {
            type: Number,
            required: true,
        },
        seater_type:{
            type:Number , 
            required:false
        }
    }
});

module.exports = mongoose.model("Property", PropertySchema , "Property");
