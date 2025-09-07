
const express = require("express");
const { createUser, loginUser, logoutUser, userDetail, feedback, getFeedback, profileUpdate } = require("../controller/userController");
const {checkLogin, roleCheck} = require("../middleware/auth.js");
const { singleUpload } = require("../middleware/multer");
const router = express.Router();

router.route("/register").post(createUser);
router.route("/login").post(loginUser);
router.route("/logout").get(logoutUser);
router.route("/getUser").get(checkLogin,userDetail);
router.route("/feedback").post(checkLogin,feedback);
router.route("/getAllFeedback").get(checkLogin,roleCheck,getFeedback);
router.route("/profileUpdate").put(singleUpload,  checkLogin,profileUpdate);

module.exports = router;