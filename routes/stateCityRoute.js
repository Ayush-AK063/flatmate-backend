const express = require('express');
const { checkLogin, roleCheck } = require('../middleware/auth');
const { createStateCity, createCity, allCityState, createArea } = require('../controller/stateCityController');

const router = express.Router();



router.route("/createStateCity").post(checkLogin ,roleCheck, createStateCity);
router.route("/addCity").put(checkLogin ,roleCheck, createCity);
router.route("/addArea").put(checkLogin ,roleCheck, createArea);
router.route("/getAllStateCity").get(allCityState);

module.exports = router;