const Event = require("../models/Event")
const Registration = require("../models/Registration")

// Get all events
const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find()
      .populate("createdBy", "name email")
      .sort({ date: 1 })

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    next(error)
  }
}

// Get single event
const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("createdBy", "name email")

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    res.status(200).json({
      success: true,
      event,
    })
  } catch (error) {
    next(error)
  }
}

// Create event
const createEvent = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      eventType,
      venue,
      date,
      startTime,
      endTime,
      capacity,
    } = req.body

    if (
      !title ||
      !description ||
      !category ||
      !eventType ||
      !venue ||
      !date ||
      !startTime ||
      !endTime ||
      !capacity
    ) {
      return res.status(400).json({
        success: false,
        message: "All event fields are required",
      })
    }

    if (Number(capacity) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Capacity must be greater than 0",
      })
    }

    if (endTime <= startTime) {
      return res.status(400).json({
        success: false,
        message: "End time must be after start time",
      })
    }

    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      category,
      eventType,
      venue: venue.trim(),
      date,
      startTime,
      endTime,
      capacity: Number(capacity),
      createdBy: req.user._id,
      status: "DRAFT",
    })

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    })
  } catch (error) {
    next(error)
  }
}

// Update event
const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    const {
      title,
      description,
      category,
      eventType,
      venue,
      date,
      startTime,
      endTime,
      capacity,
    } = req.body

    if (
      !title ||
      !description ||
      !category ||
      !eventType ||
      !venue ||
      !date ||
      !startTime ||
      !endTime ||
      !capacity
    ) {
      return res.status(400).json({
        success: false,
        message: "All event fields are required",
      })
    }

    if (Number(capacity) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Capacity must be greater than 0",
      })
    }

    if (
      Number(capacity) < event.registeredCount
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Capacity cannot be lower than current registrations",
      })
    }

    if (endTime <= startTime) {
      return res.status(400).json({
        success: false,
        message: "End time must be after start time",
      })
    }

    event.title = title.trim()
    event.description = description.trim()
    event.category = category
    event.eventType = eventType
    event.venue = venue.trim()
    event.date = date
    event.startTime = startTime
    event.endTime = endTime
    event.capacity = Number(capacity)

    await event.save()

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    })
  } catch (error) {
    next(error)
  }
}

// Delete event
const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    await Registration.deleteMany({
      event: event._id,
    })

    await event.deleteOne()

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    })
  } catch (error) {
    next(error)
  }
}

// Update event status
const updateEventStatus = async (req, res, next) => {
  try {
    const { status } = req.body

    const allowedStatuses = [
      "DRAFT",
      "PUBLISHED",
      "ONGOING",
      "COMPLETED",
      "CANCELLED",
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event status",
      })
    }

    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    const transitions = {
      DRAFT: ["PUBLISHED", "CANCELLED"],
      PUBLISHED: ["ONGOING", "CANCELLED"],
      ONGOING: ["COMPLETED", "CANCELLED"],
      COMPLETED: [],
      CANCELLED: [],
    }

    if (
      !transitions[event.status]?.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: `Cannot change status from ${event.status} to ${status}`,
      })
    }

    event.status = status

    await event.save()

    res.status(200).json({
      success: true,
      message: `Event status changed to ${status}`,
      event,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  updateEventStatus,
}