const express = require("express");
const router = express.Router();
const userController = require("../controllers/users");
router.get("/registration-dates", userController.getUsersRegistrationDate);
router.get("/monthly-stats/:year", userController.getUserStatsByYear);

module.exports = router;