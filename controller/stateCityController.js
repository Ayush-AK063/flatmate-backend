const asyncError = require("../middleware/asyncError");
const StateCityModel = require("../models/StateCityModel");
const ErrorHandler = require("../utils/errorHandler");

//create state and city
exports.createStateCity = asyncError(async (req, res, next) => {
    const { state, city, area } = req.body;
  
    if (!state || !city || !area) {
      return next(new ErrorHandler("Please enter state, city, and area", 400));
    }
  
    const stateCityExist = await StateCityModel.findOne({ state });
    if (stateCityExist) {
      return next(new ErrorHandler("State already exists", 400));
    }
  
    const cityCheck = await StateCityModel.findOne({ "city.name": city });
    if (cityCheck) {
      return next(new ErrorHandler("City already exists in some state", 400));
    }
  
    const areaCheck = await StateCityModel.findOne({ "city.name": city, "city.areas": area });
    if (areaCheck) {
      return next(new ErrorHandler("Area already exists in this city", 400));
    }
  
    const stateCity = await StateCityModel.create({
      state,
      city: [{ name: city, areas: [area] }]
    });
  
    res.status(200).json({
      status: true,
      message: "State, city, and area created successfully",
      data: stateCity
    });
  });
  

//city create state already exist
exports.createCity = asyncError(async (req, res, next) => {
  const { state, city , area} = req.body;

  if (!state || !city || !area) {
    return next(new ErrorHandler("Please enter state, city and area", 400));
  }

  const stateCityExist = await StateCityModel.findOne({ state });
  if (!stateCityExist) {
    return next(new ErrorHandler("State not exist", 400));
  }
  if (stateCityExist.city.find((c) => c.name === city)) {
    return next(new ErrorHandler("City already exist in this state", 400));
  }
  stateCityExist.city.push({ name: city, areas: [area]});
  await stateCityExist.save();

  res.status(200).json({
    status: true,
    message: "City created successfully",
    data: stateCityExist,
  });
});

//area create city already exist
exports.createArea = asyncError(async (req, res, next) => {
  const { state, city, area } = req.body;

  if (!state || !city || !area) {
    return next(new ErrorHandler("Please enter state, city and area", 400));
  }

  const stateCityExist = await StateCityModel.findOne({ state });
  if (!stateCityExist) {
    return next(new ErrorHandler("State not exist", 400));
  }
  const cityExist = stateCityExist.city.find((c) => c.name === city);
  if (!cityExist) {
    return next(new ErrorHandler("City not exist in this state", 400));
  }
  if (cityExist.areas.includes(area)) {
    return next(new ErrorHandler("Area already exist in this city", 400));
  }
  cityExist.areas.push(area);
  await stateCityExist.save();

  res.status(200).json({
    status: true,
    message: "Area created successfully",
    data: stateCityExist,
  });
});

//get all city and state
exports.allCityState = asyncError(async (req, res, next) => {
  const stateCity = await StateCityModel.find();
  res.status(200).json({
    status: true,
    message: "success",
    data: stateCity,
  });
});
