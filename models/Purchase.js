const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    PropertyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
    },
    Booked: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Purchase', purchaseSchema);