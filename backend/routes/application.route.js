const express = require("express");
const {
  getApplications,
  createApplication,
  getSingleApplication,
  deleteApplication,
  updateApplication,
} = require("../controllers/application.controller");
const router = express.Router();

router.get("/", getApplications);
router.post("/", createApplication);
router.get("/:id", getSingleApplication);
router.delete("/:id", deleteApplication);
router.put("/:id", updateApplication);

module.exports = router;
