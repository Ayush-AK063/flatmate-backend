const express = require("express");
const { createPurchase, getMyPurchases, booking, getMyBooking, getAllOrders, bookingRemove, bookingConfirm, OccupiedAdd, OccupiedRemove } = require("../controller/purchaseController.js");
const { checkLogin, roleCheck } = require("../middleware/auth.js");

const router = express.Router();


router.route("/bookAppointment/:propertyId").get( checkLogin ,createPurchase);
router.route("/getAppointments/").get( checkLogin ,getMyPurchases);
router.route("/confirmBooking/:propertyId").put( checkLogin, roleCheck ,bookingConfirm);
router.route("/removeBooking/:propertyId").put( checkLogin, roleCheck ,bookingRemove);
router.route("/listProperty/:propertyId").put( checkLogin, roleCheck ,OccupiedAdd);
router.route("/listRemoveProperty/:propertyId").put( checkLogin, roleCheck ,OccupiedRemove);
router.route("/getBooking/").get( checkLogin , getMyBooking);
router.route("/getAllOrders/").get( checkLogin ,roleCheck, getAllOrders);


module.exports = router;