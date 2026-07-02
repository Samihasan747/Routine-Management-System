const express = require("express");

const router = express.Router();

const {
  createRequest,
  getRequests,
  approveRequest,
  rejectRequest,
} = require("../controllers/requestController");

router.get("/", getRequests);

router.post("/", createRequest);

router.put("/:id/approve", approveRequest);

router.put("/:id/reject", rejectRequest);

module.exports = router;