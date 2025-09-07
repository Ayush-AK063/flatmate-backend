
const express = require("express");
const { createProperty, getAllData, updateAllData, getOneAllData, test, getCategoryData, searchLocation, getPagination, getFeaturedProperty, deleteProperty, uploadMedia, deleteMedia } = require("../controller/propertyController");
const { checkLogin, roleCheck } = require("../middleware/auth");
const { singleUpload, multiUpload } = require("../middleware/multer");
const router = express.Router();

// router.route('/semData/').get(getQuestion);
router.route('/createProperty').post(multiUpload,checkLogin,roleCheck, createProperty);
router.route('/uploadMedia').post(singleUpload,checkLogin,roleCheck, uploadMedia);
router.route('/deleteMedia').post(checkLogin,roleCheck, deleteMedia);
router.route("/getAllProperty").get(getAllData);
router.route("/updateProperty/:id").put(singleUpload,checkLogin,roleCheck,updateAllData);
router.route("/deleteProperty/:id").delete(checkLogin,roleCheck,deleteProperty);
router.route("/getProperty/:id").get(getOneAllData);
router.route("/getAllCategory/:PropertyType").get(getCategoryData);
router.route("/searchProperty/").get(searchLocation);
router.route("/getPage/").get(getPagination);
router.route("/property/featured").get(getFeaturedProperty);

module.exports = router;