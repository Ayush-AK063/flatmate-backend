const express = require("express");
const Purchase = require("../models/Purchase");
const Property = require("../models/Property");

const asyncError = require("../middleware/asyncError");
const ErrorHandler = require("../utils/errorHandler");
const userModel = require("../models/userModel");
const router = express.Router();

exports.createPurchase = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const checkPurchase = await Purchase.findOne({
    PropertyId: propertyId,
    UserId: req.user._id,
  });

  if (checkPurchase) {
    return next(new ErrorHandler("Property already Purchased", 400));
  }

  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (property.Occupied) {
    return next(new ErrorHandler("Property already Purchased", 400));
  }

  const purchase = await Purchase.create({
    UserId: req.user._id,
    PropertyId: propertyId,
  });

  res.status(200).json({
    status: true,
    message: "Appointment Booked successfully",
    data: purchase,
  });
});

//get all purchases
exports.getMyPurchases = asyncError(async (req, res, next) => {
  const purchases = await Purchase.find({ UserId: req.user._id });

  const properties = [];

  for (let i = 0; i < purchases.length; i++) {
    if (purchases[i].Booked) {
      continue;
    } else {
      const property = await Property.findById(purchases[i].PropertyId);
      const final = {
        property,
        createdAt: purchases[i].createdAt,
      };
      properties.push(final);
    }
  }

  if (properties.length === 0) {
    return next(new ErrorHandler("No purchases found", 404));
  }

  res.status(200).json({
    status: true,
    message: "success",
    properties,
  });
});

exports.booking = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const bookData = await Purchase.findOne({ PropertyId: propertyId });

  if (!bookData) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (bookData.Booked) {
    return next(new ErrorHandler("Property already Booked", 400));
  }

  bookData.Booked = true;
  await bookData.save();

  const property = await Property.findById(bookData.PropertyId);

  if (!property) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (property.Occupied) {
    return next(new ErrorHandler("Property Booked Completely", 400));
  }

  // property.Occupied = true;
  // await property.save();

  res.status(200).json({
    status: true,
    message: "Property Booked successfully",
  });
});

//booking remove

exports.bookingRemove = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const bookData = await Purchase.findOne({ PropertyId: propertyId });

  if (!bookData) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (!bookData.Booked) {
    return next(new ErrorHandler("Property not Booked", 400));
  }

  bookData.Booked = false;
  await bookData.save();

  const property = await Property.findById(bookData.PropertyId);

  if (!property) {
    return next(new ErrorHandler("Property not found", 404));
  }

  res.status(200).json({
    status: true,
    message: "Property Booked successfully",
  });
});

//getMyBooking
exports.getMyBooking = asyncError(async (req, res, next) => {
  const purchases = await Purchase.find({ UserId: req.user._id });

  const properties = [];

  for (let i = 0; i < purchases.length; i++) {
    if (!purchases[i].Booked) {
      continue;
    }
    const property = await Property.findById(purchases[i].PropertyId);
    const final = {
      property,
      createdAt: purchases[i].createdAt,
    };
    properties.push(final);
  }

  if (properties.length === 0) {
    return next(new ErrorHandler("No purchases found", 404));
  }

  res.status(200).json({
    status: true,
    message: "success",
    properties,
  });
});

// get all orders
exports.getAllOrders = asyncError(async (req, res, next) => {
  const allData = await Purchase.find();
  const properties = [];

  for (let i = 0; i < allData.length; i++) {
    const property = await Property.findById(allData[i].PropertyId);
    const user = await userModel.findById(allData[i].UserId);
    const final = {
      user,
      property,
      createdAt: allData[i].createdAt,
      purchaseID: allData[i]._id,
      bookingStatus: allData[i].Booked,
    };
    properties.push(final);
  }

  res.status(200).json({
    message: "success",
    data: properties,
  });
});

//admin confirm booking
exports.bookingConfirm = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const bookData = await Purchase.findOne({ PropertyId: propertyId });

  if (!bookData) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (bookData.Booked) {
    return next(new ErrorHandler("Property already Booked", 400));
  }

  bookData.Booked = true;
  await bookData.save();

  res.status(200).json({
    status: true,
    message: "Property Booked successfully",
  });
});

//admin remove booking
exports.bookingRemove = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const bookData = await Purchase.findOne({ PropertyId: propertyId });

  if (!bookData) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (!bookData.Booked) {
    return next(new ErrorHandler("Property not Booked", 400));
  }

  bookData.Booked = false;
  await bookData.save();

  res.status(200).json({
    status: true,
    message: "Property Removed successfully",
  });
});

//property occupied
exports.OccupiedAdd = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new ErrorHandler("Property not found", 404));
  }

  if (property.Occupied) {
    return next(new ErrorHandler("Property Booked Completely", 400));
  }

  property.Occupied = true;
  await property.save();

  res.status(200).json({
    status: true,
    message: "Property Booked Completely",
  });
});

//property occupied
exports.OccupiedRemove = asyncError(async (req, res, next) => {
  const { propertyId } = req.params;

  if (!propertyId) {
    return next(new ErrorHandler("property Id not found", 404));
  }

  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new ErrorHandler("Property not found", 404));
  }

  property.Occupied = false;
  await property.save();

  res.status(200).json({
    status: true,
    message: "Property Ready to Book",
  });
});
