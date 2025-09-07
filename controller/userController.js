const errorHandler = require("../utils/errorHandler");
const asyncError = require("../middleware/asyncError");
const userModel = require("../models/userModel");
const bcryptjs = require("bcryptjs");
const feedbackModel = require("../models/feedbackModel");

const {getDataUri} = require("../utils/dataUri.js");
const cloudinary = require("cloudinary");

exports.createUser = asyncError(async (req, res, next) => {
  const { name, email, password, phoneNumber } = req.body;
  if (!email || !password || !name || !phoneNumber) {
    return next(
      new errorHandler(
        "Please fill name, email , mobile number and password",
        400
      )
    );
  }
  const profilePic = {
    public_id: "profilePic",
    url: `https://ui-avatars.com/api/?name=${name}&background=random&size=128&rounded=true`,
  };
  const registerData = await userModel.create({
    name,
    email,
    phoneNumber,
    password,
    profilePic,
  });
  res.status(201).json({
    status: true,
    message: "User Registered Successfully",
  });
});

exports.loginUser = asyncError(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new errorHandler("Please fill email and password", 400));
  }

  const loginData = await userModel.findOne({ email });
  if (!loginData) {
    return next(new errorHandler("Invalid Details", 401));
  }

  const passCheck = await bcryptjs.compare(password, loginData.password);
  if (!passCheck) {
    return next(new errorHandler("Invalid Details", 401));
  }
  const jwttoken = loginData.generateJWT();

  res
    .status(200)
    .cookie("token", jwttoken, {
      expiresIn: new Date(
        Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      secure: true,
      sameSite: "none",
      // sameSite: "strict",
    })
    .json({
      status: true,
      message: "Login Successfully",
      token: jwttoken,
    });
});

//logout

exports.logoutUser = asyncError(async (req, res, next) => {
  res
.cookie("token", null, {
      expires: new Date(0),
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .status(200)
    .json({
      status: true,
      message: "Logout Successfully",
    });
});

//get User detail
exports.userDetail = asyncError(async (req, res, next) => {
  const userDetail = await userModel.findById(req.user._id);
  if (!userDetail) {
    next(new errorHandler("User not login", 403));
  }
  res.status(200).json({
    status: true,
    data: userDetail,
    message: `Welcome, ${userDetail.name}`,
  });
});

exports.feedback = asyncError(async (req, res, next) => {
  const { rating, message } = req.body;
  if (!rating || !message) {
    return next(new errorHandler("Please fill rating and message", 400));
  }
  const getUser = await userModel.findById(req.user._id);
  if (!getUser) {
    return next(new errorHandler("User not login", 403));
  }
  const feedbackData = await feedbackModel.create({
    message,
    rating,
    User: {
      name: getUser.name,
      email: getUser.email,
      phoneNumber: getUser.phoneNumber,
      userID: getUser._id,
    },
  });
  res.status(200).json({
    status: true,
    message: "Feedback Submitted Successfully",
  });
});

exports.getFeedback = asyncError(async (req, res, next) => {
  const feedbackData = await feedbackModel.find();
  res.status(200).json({
    status: true,
    data: feedbackData,
  });
});

exports.profileUpdate = asyncError(async (req, res, next) => {
  const { name, email, phoneNumber } = req.body;
  if (!name || !email || !phoneNumber) {
    return next(new errorHandler("Please fill all the fields", 400));
  }

  const cloud = {
    public_id: "",
    url: "",
  };

  const file = req.file;

  if (file) {
    const fileUri = getDataUri(file);
    const mycloud = await cloudinary.v2.uploader.upload(fileUri.content);
    cloud.public_id = mycloud.public_id;
    cloud.url = mycloud.secure_url;
  } else {
    const data = await userModel.findById(req.user._id);
    cloud.public_id = data.profilePic.public_id;
    cloud.url = data.profilePic.url;
  }

  const updateData = await userModel.findByIdAndUpdate(
    req.user._id,
    {
      name,
      email,
      phoneNumber,
      profilePic: {
        public_id: cloud.public_id,
        url: cloud.url,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );
  res.status(200).json({
    status: true,
    message: "Profile Updated Successfully",
  });
});
