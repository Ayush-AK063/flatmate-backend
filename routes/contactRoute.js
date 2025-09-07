
const express = require("express");
const { sendMessage, deleteMessage, getMessages } = require("../controller/contactController");
const { roleCheck, checkLogin } = require("../middleware/auth");



const router = express.Router();

router.route("/sendMessage").post(sendMessage);
router.route("/getMessages").get(checkLogin ,roleCheck ,getMessages);
router.route("/deleteMessage/:id").delete(checkLogin ,roleCheck,deleteMessage);

module.exports = router;