const express = require("express")

const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  updateEventStatus,
} = require("../controllers/eventController")

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware")

const router = express.Router()

// GET /api/events
// Public - view all events
router.get("/", getEvents)

// GET /api/events/:id
// Public - view single event
router.get("/:id", getEventById)

// POST /api/events
// Admin - create event
router.post(
  "/",
  protect,
  adminOnly,
  createEvent
)

// PUT /api/events/:id
// Admin - update event
router.put(
  "/:id",
  protect,
  adminOnly,
  updateEvent
)

// DELETE /api/events/:id
// Admin - delete event
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteEvent
)

// PATCH /api/events/:id/status
// Admin - update event lifecycle status
router.patch(
  "/:id/status",
  protect,
  adminOnly,
  updateEventStatus
)

module.exports = router