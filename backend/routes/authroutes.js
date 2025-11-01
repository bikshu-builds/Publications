const express = require("express");
const router = express.Router();


const {
  sendOtp,
  verifyOtp,
} = require("../controller/authcontroller");


const auth = require("../middleware/authmiddleware");


router.post("/sendotp", sendOtp);
router.post("/verifyotp", verifyOtp);


module.exports = router;
