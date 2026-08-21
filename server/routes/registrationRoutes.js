const express = require("express")

const {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController")

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware")

const router = express.Router()

// POST /api/registrations/:eventId
// Student - register for an event
router.post(
  "/:eventId",
  protect,
  registerForEvent
)

// GET /api/registrations/my
// Student - view own registrations
router.get(
  "/my",
  protect,
  getMyRegistrations
)

// GET /api/registrations/event/:eventId
// Admin - view registrations for an event
router.get(
  "/event/:eventId",
  protect,
  adminOnly,
  getEventRegistrations
)

// DELETE /api/registrations/:eventId
// Student - cancel registration
router.delete(
  "/:eventId",
  protect,
  cancelRegistration
)

module.exports = router