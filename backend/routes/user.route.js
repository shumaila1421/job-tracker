const express = require("express");
const { register, login } = require("../controllers/user.controller");
const router = express.Router();
const auth = require("../middleware/auth.middleware");

router.post("/register", register);

router.post("/login", login);

module.exports = router;
